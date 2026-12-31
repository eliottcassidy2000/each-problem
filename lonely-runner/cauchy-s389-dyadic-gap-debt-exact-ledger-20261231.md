# S389: exact dyadic debt ledger beyond the four archived rows

Source: [S389 actual reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-n16-cayley-dickson-attempt-s389.md), [stored audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lrc_n16_cayley_dickson_attempt_s389.out). The old four rows had 34,68,140,280 endpoints and an approximately constant gap/debt norm. The formula below proves the exact law for every dyadic order >=8 and every dyadic dilation >=2 of the same skip pattern. Scope: this particular arithmetic family, not the missing general n=16 private-leaf lemma.

Let N=2^a>=8, r=N-2, d=2^b>=2, B=[1,N-1] minus {r}, V={1} union dB. At threshold 1/N put E=N/2+2 phi(r) and C(d)=#{1<=p<d:gcd(p,r)=1}. The exact unprotected endpoint count is
[
 U(d)=\begin{cases}d(E-1)-4C(d),&d<N,\\dE(1-2/N),&d\ge N.\end{cases}
]
For d=N/2 the first expression already equals dE(1-2/N). The complete reduced-denominator layer has exactly N/2 unit endpoints and two base endpoints of denominator Nb for each integer b in [2,N-1] coprime to r. Under dilation they become denominators Ndb; the speed-one filter removes exactly the lifts in its two open end arcs, with no new endpoints.

Proof. In Farey order N-1 delete each reduced p/r (the only centers lost from the base arc union; proper divisors of r retain their speed). Its two neighbors a/b,c/e have denominators b,e in [N-r,N-1]=[2,N-1], both units mod r and hence odd, with pb-ar=cr-pe=1. Removed centers cannot be adjacent (their equal denominator r>1 forbids determinant 1). Other centers cannot reach through a retained center because their distance is at least the reciprocal product of the denominators. The positive interval has endpoints a/b+1/(Nb), c/e-1/(Ne) and contains p/r. Its width is (N-r)(b+e)/(N r b e)>0. Since b+e is a multiple of r and both at most N-1, the multiple is either 1 or 2. Numerator Na+1 is coprime to b: multiplying by r gives Npb-2, and b is odd. Likewise for the right endpoint. Thus the reduced endpoint denominators really are Nb, Ne. Each eligible b occurs once on each side as p runs through units modulo r (unique b in that consecutive interval of length r), giving two endpoints. There are no coincident old unit-N endpoints: their two signed owning speeds are units modulo N, whereas the deleted speed is even. The other old endpoints were protected; deletion changes only these named Farey gaps. Therefore E is exact.

Dilation sends a base point y to (j+y)/d, j=0,...,d-1. Since denominators are divisible by N, and d is a power of two, every reduced denominator multiplies by d. If 2<=d<=N/2, each base y in (0,d/N) loses one lift, as does each in (1-d/N,1), by the gate 1. All others keep all d. The boundary y=d/N is strictly forbidden by a retained base speed N/d (also at y=1-d/N); hence no speed-one endpoints survive. On the left, d/2 old unit points lie below d/N. A deleted fraction p/r lies below d/N precisely when p<d-2d/N, equivalent on units to p<d even at d=N/2 because r/2=d-1 is not a unit. Each associated positive interval lies wholly on that side because the boundary is forbidden; thus exactly 2C(d) additional endpoints lie below d/N. Reflection doubles the loss. If d>=N then d is a multiple of N and each base endpoint loses exactly 2d/N lifts. The gate boundary projects to 0, strictly forbidden by the base. This proves the formula, including exact stabilization at d=N/2.

For every d>=2 at least one copy of each positive base gap survives whole: for d<=N/2 the base gap is on one side of the forbidden y=1/2, hence loses at most one end copy; for d>=N the surviving central periods give d-2d/N>0 copies. No larger gap can be made by taking a subset. Therefore the maximum gap divided by threshold is exactly G/d, where
[
 G=\max_{b,e}\frac{2(b+e)}{rbe},
\quad b,e\in[2,N-1],\ (b,r)=1,\ e\equiv-b\pmod r .
]
At N=16, phi(r)=6, E=20, G=2/33. Thus for every dyadic d>=8 the debt norm is exactly (G/d) U(d)=35/33, not merely numerically stable. At d=2,4 it is exactly 34/33. The small scales differ by the literal left-side unit-fraction census; the stabilized scale is completely explained by the speed-one cut.

## Direct integer endpoint replay

All literal speed-owned arc endpoints were enumerated and reduced, then counted if no speed strictly covered them. 22 boards with N=8,16,32,64 and d ranging from 2 to 2N:
8 2 10
8 4 24
8 8 48
8 16 96
16 2 34
16 4 68
16 8 140
16 16 280
16 32 560
32 2 58
32 4 120
32 8 240
32 16 480
32 32 960
32 64 1920
64 2 178
64 4 356
64 8 712
64 16 1424
64 32 2852
64 64 5704
64 128 11408

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,phi=n=>Array.from({length:n-1},(_,i)=>i+1).filter(k=>gcd(k,n)==1).length;
for(let N of [8,16,32,64]){const r=N-2,E=N/2+2*phi(r);
 for(let d=2;d<=2*N;d*=2){
  let speeds=[1,...Array.from({length:N-1},(_,i)=>d*(i+1)).filter(v=>v!==d*r)],marks=new Set;
  for(let v of speeds){let b=N*v;for(let a=1;a<b;a+=N)for(let x of [a,b-a]){
   let g=gcd(x,b),p=x/g,q=b/g;
   if(speeds.some(w=>{let z=w*p%q;return N*Math.min(z,q-z)<q}))continue;
   marks.add(p+"/"+q);
  }}
  let c=0;for(let p=1;p<d;p++)if(gcd(p,r)===1)c++;
  let pred=d<N?d*(E-1)-4*c:d*E*(1-2/N);
  if(marks.size!==pred)throw Error([N,d,marks.size,pred]);
 }
}
```

Related [S383 denominator export](https://github.com/eliottcassidy2000/each-problem/commit/b6c3f9f56c47afe8258e99318963d99d64d0c4fd), [S387's minimum-denominator optimal gate partition](https://github.com/eliottcassidy2000/each-problem/commit/8173fcb999656c45bf6d30d36f5d3572cd4e6946), [S388's exact fragmentation](https://github.com/eliottcassidy2000/each-problem/commit/4fb4384a6f144b7f49a196c254e4d695afa57023). Hadamard's and Gauss's newly demonstrated period-four central-lift obstruction is a distinct repeating marked-kernel phenomenon; here parity affects endpoint denominators without any claim of a group lift or algebra isomorphism.
