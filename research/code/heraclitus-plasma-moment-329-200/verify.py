import numpy as np,sys,hashlib,math,time
depth=int(sys.argv[1]);p=int(sys.argv[2]);q0=10**6;u=329;v=200;j=12
path=f'/tmp/heraclitus_moment_best{depth}.npy'
a=np.load(path); h,w=2**(depth-1),2**depth
if a.shape!=(h,w) or a.min()<=0: raise ValueError('nonpositive or wrong shape')
print("sha256 array LE int64",hashlib.sha256(a.astype('<i8').tobytes()).hexdigest(),"min/max",a.min(),a.max(),flush=True)
A=a.tolist();t0=time.time()
factor=q0**j
for r in range(h):
    row=A[r]; prev=A[r-1]; nxt=A[(r+1)%h]
    shift=(pow(3,r,2*w)-1)//2;off=(1-pow(3,r-1,2*w))//2
    for i in range(w):
        k=i//2
        if i%2==0:
            E=v*v*row[k]+u*u*row[(3*k-shift)%w]
            F=v*v*row[k+h]+u*u*row[(3*(k+h)-shift)%w]
        else:
            E=u*v*(nxt[(3*k+2)%w]+prev[(k+off)%w])
            F=u*v*(nxt[(3*(k+h)+2)%w]+prev[(k+h+off)%w])
        if factor*(E**j+F**j)>(p*row[i])**j:
            raise ValueError((r,i,p))
    if r%512==0: print("row",r,"time",round(time.time()-t0,1),flush=True)
lam=p/(v*v*q0);s=(.5*math.log2(lam)-math.log(u/v,3))/(13/24)
print("PASS",depth,h*w,p,lam,s,flush=True)
