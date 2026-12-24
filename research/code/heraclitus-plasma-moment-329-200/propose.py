import numpy as np, math, sys, time
j=12
u,v=329,200
z=u/v
t0=time.time()
V=np.ones((8,16))
for d in range(4,12):
    h,w=2**(d-1),2**d
    if d>4: V=np.tile(V,(2,2))
    r=np.arange(h)[:,None]; q=np.arange(w)[None,:]
    powers=np.array([pow(3,int(i),2*w) for i in range(h)])[:,None]
    shift=(powers-1)//2
    off=(1-np.roll(powers,1,axis=0))//2
    ei=(3*q-shift)%w
    oi=(q+off)%w
    oj=(3*q+2)%w
    best=1e9
    for k in range(100 if d<11 else 250):
        E=(V+z*z*V[r,ei])**j
        O=(z*(V[(r+1)%h,oj]+V[(r-1)%h,oi]))**j
        W=np.empty_like(V)
        W[:,::2]=(E[:,:h]+E[:,h:])**(1/j)
        W[:,1::2]=(O[:,:h]+O[:,h:])**(1/j)
        ratio=float(np.max(W/V))
        if k%25==0 or k==249:
            s=(.5*math.log2(ratio)-math.log(z,3))/(13/24)
            print(d,k,ratio,s,round(time.time()-t0,1),flush=True)
        if d==11 and ratio<best:
            best=ratio
            np.save('/tmp/heraclitus_moment_v.npy',np.rint(V*1e9).astype(np.int64))
        V=W/W.max()
print("done",best,flush=True)
