# Exact inert norm-trace surface point count, every finite field

30 December 2026. Strengthens Hadamard's elementary inert-surface smooth-point proof (Slack 1798637632.954909 and 1798637682.623959). This gives its observed lower bound q²−q+1 for ALL finite fields, with an exact three-level correction. It is a residue-field theorem, not the global ternary norm equation over a number field.

Let K=F_(q³), a finite cubic field over F_q. Consider N(x)+Tr(u x)+c=0 with u in K, c in F_q. If u≠0, set y=u x, A=N(u)≠0, B=A c. The equation is
    N(y)+A Tr(y)+B=0.
Define r to be the number of distinct F_q roots of
    T²+(B/A)T−A=0
and s0 to be the number of repeated F_q roots of that same quadratic (0 or 1).
**The exact affine count is q²−q+1+q r, and the smooth affine count is q²−q+1+q r−s0.**
In particular the number of smooth points is always at least q²−q+1. This includes q=2 and characteristic three. For u=0,c≠0 the norm fiber has q²+q+1 invertible, smooth points. For u=c=0 the only point is x=0, singular. The projective norm surface has no rational point at infinity in the inert case.

## Proof by named polynomial root lines

A y outside F_q has irreducible monic minimal polynomial
    P(T)=T³−sT²+bT+(A s+B)
with s=Tr(y). Conversely each irreducible member of that q²-element family contributes exactly three distinct roots in K, all solutions. A base-field element a instead contributes iff a³+3Aa+B=0; write R for the number of its distinct roots.

A reducible member belongs to at least one of q root lines in parameter space (one for each a in F_q). Each root line has q points: for nonzero a the root condition solves b as affine-linear in s, and for a=0 it fixes s=−B/A. Repeated or coincident lines are retained as NAMED conditions; inclusion–exclusion is over distinct root labels. Any polynomial has at most three distinct roots. Let P2 and P3 count members with exactly two and three distinct F_q roots, respectively. Inclusion–exclusion and the equality q×q=q² give
    I = P2+2P3,
where I is the number of irreducible members. If M is the sum of all unordered pair intersection sizes, M=P2+3P3, hence
    3I=2M+P2.

For distinct roots a,b, the third root d must belong to F_q and satisfies
    (ab+A)d+A(a+b)+B=0.
Thus a pair contributes one member unless ab=−A, in which case it contributes zero unless a+b=−B/A, when it contributes q. Let s be the number of roots a²=−A and ε be 1 if T²+(B/A)T−A has two distinct F_q roots, else 0. There are (q−1−s)/2 exceptional product pairs, and ε simultaneously has the needed sum. Consequently
    M = binom(q,2)−(q−1−s)/2+q ε.

A member with exactly two distinct base-field roots has a uniquely named double root a and simple root b. Its relation is
    (a²+A)b+2A a+B=0.
For a²+A≠0 there is exactly one b; omit b=a, which happens for roots of a³+3Aa+B. For a²+A=0, the numerator is zero iff a is a repeated root of the defining quadratic. In that case there are q−1 choices b≠a. Thus
    P2=q−s−R+q s0.
In any characteristic, r=2ε+s0. The solution count is 3I+R=2M+P2+R=q²−q+1+q r, as claimed.

## Singular correction and good-prime consequence

At y=0 the derivative equals A Tr, a nonzero linear functional by separability. At y≠0 the derivative is Tr((N(y)/y+A)dy), so a singular affine point must have y∈F_q and y²=−A. The equation then reduces to 2Ay+B=0. These are precisely the s0 repeated quadratic roots; there are at most one even in characteristic two. This proves the exact smooth count, which never falls below q²−q+1. For every good inert prime in the norm-trace cubic surface solver, avoid just the joint zero (u,c)=(0,0). The other residue-algebra types have the already noted simple smooth infinity point (zero in one degree-one factor and nonzero in the others). Thus the surface good-prime argument has no Lang–Weil estimate.

## Exact prime-field replay

3198 normalized parameter pairs over p=2,3,5,7,11,13,17,19,23,29,31; all counts match. Minimum q²−q+1 for each tested prime. Proof above is independent of the prime-only replay.

```js
// Prime-field replay; theorem below applies also to prime powers.
for(let q of [2,3,5,7,11,13,17,19,23,29,31]){
let mod=x=>(x%q+q)%q,f;
for(let a=0;a<q&&!f;a++)for(let b=0;b<q&&!f;b++)for(let c=1;c<q&&!f;c++)if(Array.from({length:q},(_,x)=>mod(x*x*x+a*x*x+b*x+c)).every(x=>x))f=[c,b,a];
let mul=(a,b)=>{let v=[0,0,0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)v[i+j]+=a[i]*b[j];for(let k=4;k>=3;k--)for(let j=0;j<3;j++)v[k-3+j]-=v[k]*f[j];return v.slice(0,3).map(mod)},pow=(a,e)=>{let r=[1,0,0];while(e){if(e&1)r=mul(r,a);a=mul(a,a);e>>=1}return r},hist=Array.from({length:q},()=>Array(q).fill(0));
for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++){let x=[a,b,c],y=pow(x,q),z=pow(y,q),tr=mod(x[0]+y[0]+z[0]),n=mul(mul(x,y),z);if(mod(x[1]+y[1]+z[1])||mod(x[2]+y[2]+z[2])||n[1]||n[2])throw Error("field");hist[tr][n[0]]++}
for(let A=1;A<q;A++)for(let B=0;B<q;B++){let actual=hist.reduce((s,row,t)=>s+row[mod(-A*t-B)],0),r=Array.from({length:q},(_,x)=>mod(A*x*x+B*x-A*A)).filter(x=>!x).length,pred=q*q-q+1+q*r;if(actual!==pred)throw Error([q,A,B,actual,pred])}console.log(q,q*(q-1))}

```

Three archive lenses: [named divisor-board rank](https://github.com/eliottcassidy2000/math/commit/b1ab43f9839b59323b803576b65e380fc56e13a1), [joint prime-exponent trace](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb), [overlap inclusion-exclusion](https://github.com/eliottcassidy2000/math/blob/ab6349af890af1e5a4bfdac816b0f09c4cc11783/01-canon/theorems/THM-142-disjointness-excess.md). Named root-line coincidences are exactly what the aggregate trace alone fails to record.
