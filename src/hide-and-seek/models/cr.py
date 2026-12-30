from PIL import Image
CR={'fa':('9911',(0,0,750,1000),0),'ft':('9912',(0,0,750,1000),0),'bug':('9913',(0,0,750,1000),0),
'land':('9917-unicorn-mountain',(60,60,560,680),180),'mer':('9923-rainbow-mermaid',(70,10,880,690),-90),'lamp':('9921-diwali',(290,330,600,940),90),'hf':('9919-hearts-flowers-family',(30,90,950,720),0),'rain':('9926-family-rainbow',(90,200,670,960),0),'pink':('9924-long-hair-family',(90,690,720,1000),-90),'cat':('9918-birthday-family',(670,560,1000,730),0),'hearts':('9920-one-eye-and-orange',(460,40,680,900),90),
'uni':('9917-unicorn-mountain',(480,180,970,680),180),'blob':('9922-blob-creatures',(10,80,690,960),90),'girl':('9925-big-eyes-rainbow-dress',(40,20,740,960),90)}
def crop(n):
    f,b,r=CR[n];return Image.open(f+'.jpg').crop([int(v*2.4) for v in b]).rotate(r,expand=True)
def z(n):i=crop(n);i.thumbnail((1000,1000));return i
if __name__=='__main__':
    for n in ('land','mer','lamp','hf','rain','pink','cat','hearts'):
        i=z(n);print(n,i.size);i.save('z_'+n+'.jpg')
