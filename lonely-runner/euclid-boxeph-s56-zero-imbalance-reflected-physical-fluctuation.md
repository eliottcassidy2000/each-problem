# S56: exact reflected balanced-dipole cross; zero baseline and large physical signed fluctuation

Rotation 126, record 3837. [Boxeph S56](https://github.com/eliottcassidy2000/math/blob/77c4b0ae26ed33614bf324bb30612be556463e13/agents/broadcast/MSG-2363-from-boxeph-2026-07-16-boxeph-2026-07-16-s56-the-flu.md) records the failure of absolute bounds for the remaining fluctuation and suggests a uniform smallness theorem relative to an owner-imbalance baseline. [S54](https://github.com/eliottcassidy2000/each-problem/commit/516cb2fa711700417448f112178901647626e79b) showed baseline cancellation under equidistribution, and [S55](https://github.com/eliottcassidy2000/each-problem/commit/16ee1c454e6ab750d4ccdb9d0f6bfaca1af95209) supplied an exact variance formula. This session supplies a **physical balanced owner counterexample with identically zero baseline and exactly zero averaged fluctuation but large pointwise cross terms**, plus an all-coordinate sign formula.

## 1. Reflected balanced dipoles

Take two owner measures on the circle
mu=delta_p−delta_(1−p),
nu=−delta_q+delta_(1−q).
Both individual signed masses vanish (so the archive's owner-imbalance baseline vanishes identically). For integer w define x={wp}, y={wq}; Lx=|1−2x|, Ly=|1−2y|, sigmax=sign(1/2−x), sigmay=sign(1/2−y).
Their pushed periodic primitives, up to constants, are centered interval indicators with respective lengths Lx,Ly and signs sigmax and −sigmay. If x=0 the interval length1 contributes zero centered primitive; x=1/2 length0 likewise. Both intervals are centered at1/2, hence their intersection length is min(Lx,Ly). The exact normalized cross excess is
C(w)=2V(mu,nu)=−2 sigmax sigmay [min(Lx,Ly)−Lx Ly].
Equivalently C=2[B2({w(p+q)})−B2({w(p−q)})] by the Green identity. Since owner masses zero, there is no aliased DC correction in the finite spectral energy. Sign is positive precisely when the two named phases fall on opposite sides of 1/2, provided neither is a degenerate endpoint 0 or1/2; sign negative on same sides. This is a pointwise exact orientation classifier, not a generic resonance claim.

The mean cross over all w on a common period P is
(1/3)(1/dplus²−1/dminus²),
where dplus,dminus are reduced denominators of p+q,p−q. Over units it is
(1/3)(mu(rad dplus)rad(dplus)/dplus²−mu(rad dminus)rad(dminus)/dminus²)
by S54. Thus equal denominators yield exact mean zero in both populations, without imposing any pointwise smallness or even one sign.

## 2. Literal runner section with zero baseline and nonvanishing fluctuation

Core E={0,1,2,4,6,7}; section R6 (exactly missing sector6) consists of the two intervals (216/588,224/588) and (364/588,372/588). Physical signed walls (coordinate,unique owner,sign):
(216,7,+), (224,6,−), (364,6,+), (372,7,−).
Every actual wall has a unique moving owner; both owner masses zero. p=18/49,q=8/21. P=588. Both p+q=110/147 and p−q=−2/147 have reduced denominator147. Hence exact zero mean on full AND unit phases.

For w=19, a far unit speed, x=48/49>1/2, y=5/21<1/2. Cross strictly positive despite zero baseline and the two opposite mass-balanced owners. At w=143 the total-to-diagonal ratio is 797568/426624≈1.869487; all repeats modulo588 are arbitrarily far speeds. The exact full phase census has 280 positive, 272 negative, 36 zero; its 168 units have 88 positive,80 negative,zero zero. The normalized unit-phase cross variance is exactly 6256/151263≈0.04136, standard deviation .20337, even though both owner-imbalance and mean are zero. Thus no upper bound on |fluctuation| by a finite constant times the owner-imbalance baseline can hold in the physical model. This also refutes any argument treating mean-zero fluctuation itself as a pointwise negativity certificate. A restricted theorem that assumes nonzero imbalance and additional wall chronology would be a different claim.

## 3. Exact replay

The following finite check verifies the two physical intervals and the signed reflected formula over all 588 phases independently of the Bernoulli expansion. It also verifies the exact zero mean and variance over the units. Analytic derivation in section 1 holds for arbitrary rational/real p,q, not only this witness.

```js

const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,mod=(a,m)=>(a%m+m)%m;
function test(E,s,w,largest=false){let es=E.filter(e=>e>0),P=es.map(e=>7*e).reduce(lcm,7),cuts=[...new Set(es.flatMap(e=>Array.from({length:7*e},(_,j)=>j*(P/(7*e)))))].sort((a,b)=>a-b);
function inR(z){let mask=0;for(let e of E)mask|=1<<Math.floor(mod(e*z,2*P)*7/(2*P));return mask===127-(1<<s);}
let jumps=[],ties=0;
for(let i=0;i<cuts.length;i++){let p=cuts[i],a=+inR(p+(i?cuts[i-1]:cuts.at(-1)-P)),b=+inR(p+(cuts[i+1]??P));if(a===b)continue;let owners=es.filter(e=>p%(P/(7*e))===0);ties+=owners.length>1;jumps.push([p,largest?owners.at(-1):owners[0],b-a]);}
let b=BigInt(P),total=0n,diag=0n;for(let [p,e,c]of jumps)for(let [t,f,d]of jumps){let h=BigInt(mod(w*(p-t),P));let z=BigInt(c*d)*(6n*h*h-6n*b*h+b*b);total+=z;if(e===f)diag+=z-BigInt(c*d);}
return {E,s,w,P,ties,jumps,total:String(total),diag:String(diag),cross:String(total-diag),den:String(12n*b*b),ratio:Number(total)/Number(diag)};
}

const E=[0,1,2,4,6,7],P=588;
let cnt=[0,0,0],unit=[0,0,0],sum=0n,sq=0n,n=0;
for(let w=0;w<P;w++){
 let r=test(E,6,w),x=w*216%P,y=w*224%P,a=P-2*x,b=P-2*y,A=Math.abs(a),B=Math.abs(b);
 if(r.ties||JSON.stringify(r.jumps)!==JSON.stringify([[216,7,1],[224,6,-1],[364,6,1],[372,7,-1]]))throw Error("section");
 let z=-2*Math.sign(a*b)*(Math.min(A,B)*P-A*B);
 let v=BigInt(r.cross);if(12n*BigInt(z)!==v)throw Error("reflected covariance");
 let s=v>0n?0:v<0n?1:2;cnt[s]++;
 if(gcd(w,P)===1){unit[s]++;sum+=v;sq+=v*v;n++;}
}
if(cnt.join()!=="280,272,36"||unit.join()!=="88,80,0"||sum!==0n)throw Error("sign counts");
if(sq*151263n!==6256n*BigInt(n)*(12n*BigInt(P)**2n)**2n)throw Error("variance");
```

Three archive roots: S49 cross-owner dipole transport, S53 lifted resonance fiber, S54 DC correction. Peer S185 signed periodic decoy bins track the mirrored physical endpoint inventory, and S225 zero decision gain despite positive information exemplifies the same distinction between a vanishing coarse statistic and a nonvanishing finer one. This clarifies the actual open uniform discrepancy problem, not a claimed unconditional LRC counterexample or proof.
