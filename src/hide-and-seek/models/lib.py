import bpy,math,random
from mathutils import Vector
def lin(h):
    h=h.lstrip('#');r=[int(h[i:i+2],16)/255 for i in(0,2,4)];return [c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4 for c in r]+[1]
def reset(w,h,samples,transp):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=samples;s.cycles.use_denoising=True;s.cycles.denoiser='OPENIMAGEDENOISE';s.cycles.max_bounces=5
    s.render.resolution_x=w;s.render.resolution_y=h;s.render.film_transparent=transp;s.view_settings.view_transform='Standard';s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA' if transp else 'RGB'
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;b=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground');b.inputs[0].default_value=lin('#dfe6f5');b.inputs[1].default_value=.8;return s
M={}
def mat(c,rough=.8,bump=.0,scale=60,emit=0):
    k=(c,rough,bump,scale,emit)
    try:
        if k in M and M[k].name:return M[k]
    except ReferenceError:pass
    m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree.nodes;p=[x for x in n if x.type=='BSDF_PRINCIPLED'][0];p.inputs['Base Color'].default_value=lin(c);p.inputs['Roughness'].default_value=rough
    if emit:p.inputs['Emission Color'].default_value=lin(c);p.inputs['Emission Strength'].default_value=emit
    if bump:
        t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=scale;b=n.new('ShaderNodeBump');b.inputs['Strength'].default_value=bump;m.node_tree.links.new(t.outputs[0],b.inputs['Height']);m.node_tree.links.new(b.outputs[0],p.inputs['Normal'])
    M[k]=m;return m
def fin(o,m,bev=0,sub=0,smooth=True):
    o.data.materials.append(m)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=5
    if sub:
        b=o.modifiers.new('s','SUBSURF');b.levels=b.render_levels=sub
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
    return o
def box(l,s,m,bev=.05,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=l,rotation=rot);o=bpy.context.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False);return fin(o,m,min(bev,min(s)*.49))
def cyl(l,r,h,m,bev=.03,rot=(0,0,0),r2=None,v=64):
    bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r if r2 is None else r2,depth=h,location=l,rotation=rot);o=bpy.context.object;return fin(o,m,bev)
def ball(l,s,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,location=l,rotation=rot);o=bpy.context.object;o.scale=(s,s,s) if isinstance(s,(int,float)) else s;return fin(o,m)
def tor(l,R,r,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=72,minor_segments=20,location=l,rotation=rot);return fin(bpy.context.object,m)
def cushion(l,s,m,rot=(0,0,0),p=.55):  # soft pillow: a cube swollen in the middle, thin at the edge
    bpy.ops.mesh.primitive_cube_add(size=2,location=l,rotation=rot);o=bpy.context.object
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.subdivide(number_cuts=14);bpy.ops.object.mode_set(mode='OBJECT')
    for v in o.data.vertices:
        x,y,z=v.co;e=max(0,(1-x**4)*(1-y**4))**p;q=1-.07*(1-(1-abs(x))**2)*(abs(y)<.8);v.co=(x*(1-.08*(1-y*y)),y*(1-.08*(1-x*x)),z*(.12+.88*e))
    o.scale=(s[0]/2,s[1]/2,s[2]/2);return fin(o,m,0,1)
def tube(pts,r,m):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=6;c.use_fill_caps=True;s=c.splines.new('NURBS');s.points.add(len(pts)-1);s.use_endpoint_u=True;s.order_u=3
    for p,q in zip(s.points,pts):p.co=(*q,1)
    o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);c.materials.append(m);return o
def poly(pts,l,d,m,bev=.03,rot=(math.pi/2,0,0)): # flat outline (x,z) pushed out by d
    me=bpy.data.meshes.new('p');n=len(pts);me.from_pydata([(x,y,-d/2) for x,y in pts]+[(x,y,d/2) for x,y in pts],[],[list(range(n))[::-1],list(range(n,2*n))]+[[i,(i+1)%n,(i+1)%n+n,i+n] for i in range(n)]);o=bpy.data.objects.new('p',me);bpy.context.collection.objects.link(o);o.location=l;o.rotation_euler=rot
    o.data.materials.append(m)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=4;b.limit_method='ANGLE'
    return o
def area(l,t,size,e,c='#ffffff'):
    d=bpy.data.lights.new('a','AREA');d.energy=e;d.size=size;d.color=lin(c)[:3];o=bpy.data.objects.new('a',d);o.location=l;o.rotation_euler=(Vector(t)-Vector(l)).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(o);return o
def sun(d,e,ang,c='#fff1dc'):
    L=bpy.data.lights.new('s','SUN');L.energy=e;L.angle=ang;L.color=lin(c)[:3];o=bpy.data.objects.new('s',L);o.rotation_euler=Vector(d).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(o);return o
def cam(l,t,lens,ortho=0):
    c=bpy.data.cameras.new('c');c.lens=lens
    if ortho:c.type='ORTHO';c.ortho_scale=ortho
    o=bpy.data.objects.new('c',c);o.location=l;o.rotation_euler=(Vector(t)-Vector(l)).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(o);bpy.context.scene.camera=o;return o
def shot(f):bpy.context.scene.render.filepath=f;bpy.ops.render.render(write_still=True)
