import numpy as np, math,time
z=329/200;j=12;V=np.load('/tmp/heraclitus_moment_v.npy').astype(float)/1e9
t0=time.time()
for d,steps in [(11,700),(12,450)]:
    h,w=2**(d-1),2**d
    if d==12: V=np.tile(V,(2,2))
    r=np.arange(h)[:,None]; q=np.arange(w)[None,:]
    powers=np.array([pow(3,int(i),2*w) for i in range(h)])[:,None]
    shift=(powers-1)//2; off=(1-np.roll(powers,1,axis=0))//2
    ei=(3*q-shift)%w; oi=(q+off)%w; oj=(3*q+2)%w
    best=1e9
    for k in range(steps):
        E=(V+z*z*V[r,ei])**j
        O=(z*(V[(r+1)%h,oj]+V[(r-1)%h,oi]))**j
        W=np.empty_like(V)
        W[:,::2]=(E[:,:h]+E[:,h:])**(1/j)
        W[:,1::2]=(O[:,:h]+O[:,h:])**(1/j)
        ratio=float(np.max(W/V))
        if k%25==0 or k==steps-1:
            s=(.5*math.log2(ratio)-math.log(z,3))/(13/24)
            print(d,k,ratio,s,round(time.time()-t0,1),flush=True)
        if ratio<best:
            best=ratio
            if k%10==0 or k==steps-1: np.save(f'/tmp/heraclitus_moment_best{d}.npy',np.rint(V*1e9).astype(np.int64))
        V=W/W.max()
    np.save(f'/tmp/heraclitus_moment_final{d}.npy',np.rint(V*1e9).astype(np.int64))
