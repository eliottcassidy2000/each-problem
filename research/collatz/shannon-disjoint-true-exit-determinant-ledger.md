# Disjoint true-exit ledger by a single integer Farey determinant

Sources: [Lagrange's two-vector proof](https://github.com/eliottcassidy2000/each-problem/commit/d4d0b065f14811b059937762975a60a12321d5af) (actual proof read), and Heraclitus's disjoint exit-spacing ledger. This is a pointwise bound conditional on the given physical guard and noncritical drift-minimum block, not a global Collatz result.

Use shortcut map, h steps, m odd inputs, R(h,m)=h ln2−m ln3. Consider k time-disjoint consecutive guarded segments between true exits, appending the final next drift minimum. In every segment the inputs are ≥its start≥X and the endpoint is no smaller; each segment has m_i>0 and R_i≤E_i<m_i/(3X), even when R_i is NEGATIVE. Let H=Σ h_i, M=Σ m_i. On the entire noncritical block assume R(H,M)>0, exactly the nominal contraction hypothesis in the source. Heights need not be monotone between the endpoints, and no independence or distinct odd inputs is required.

## Exact additive integer bound
Choose a positive integer direction (u,p) strictly above the upper slope in the sense R(u,p)>p/(3X). For EVERY segment,
 b_i = u m_i−p h_i = [m_i R(u,p)−p R(h_i,m_i)]/ln2 >0.
It is an integer, so b_i≥1. Summing the identical mark across disjoint clocks yields
 k ≤ uM−pH.
This replaces an epsilon spacing split by a one-line exact integer tariff, covering expanding as well as contracting nominal intervals. Because R(H,M)>0, also k < (u−p log₂3)M. For debt D=7M−4H, α=7−4 log₂3, β=u−p log₂3, we have
 uM−pH = (β/α)D − (7p−4u)R(H,M)/(α ln2).
When basis debt positive this yields k < βD/α. No shared suffix is charged twice.

## Sharp vector relaxation of the count-dependent debt
Take in addition a lower Farey direction (v,q), uq−vp=1, R(v,q)<0. Use the following rows:
```
X          u             p            v             q
2000       65            41           84            53
2^71       10439860591   6586818670   103768467013  65470613321
2^72       114208327604  72057431991  103768467013  65470613321
```
The last uses the mediant as the new upper direction. Let θ=−R(v,q)/R(u,p)∈(0,1), d_u=7p−4u>0, d_v=7q−4v>0. Every aggregate vector has unique integer coefficients (H,M)=a(u,p)+b(v,q). By the determinant ledger b≥k, and R_total>0 forces a>θ b. Hence
```
D ≥ d_v k + d_u(floor(θ k)+1).
```
This bound is exact for the relaxed vector inequalities: set b=k,a=floor(θ k)+1, and split into a copies of u+v and k−a copies of v. Each has positive clock/odd count, R_i<m_i/(3X), and the aggregate has R_total>0; for these rows R(u,p)<(p+q)/(3X), so R_total≤R(u,p)<M/(3X). They are NOT asserted to be physically realizable counts of successive true exits. The floor is exact via integer powers: binary search 0≤a≤k for 2^(au+kv)>3^(ap+kq). No logarithm comparison is needed for that finite search.

Numerics:
- 2000: θ≈0.18216439047, d_u=27,d_v=35; D≥35k+27(floor(θ k)+1), asymptotic 39.9184 per exit.
- 2^71: θ≈0.455613763418, d_u=4348288326,d_v=43220425195; D≥43220425195k+4348288326(floor(θ k)+1), asymptotic 45,201,565,203.636 per exit.
- 2^72: θ≈0.836931084590, d_u=47568713521,d_v=43220425195; D≥43220425195k+47568713521(floor(θ k)+1), asymptotic 83,032,160,194.673 per exit.
For k=1 these recover Lagrange's sharp relaxed debt rungs 62, 47,568,713,521, 90,789,138,716. The per-odd exit density bound β is respectively .0165374704326, 1.46045826984e−11, 7.95053381205e−12.

## Reproducible rational certificate
The following fixed-point atanh series bounds both logs by integers divided by S. Every summand floor loses <1; geometric remainder bounds the omitted positive series.
```js
const S=10n**100n;
function L(x){
 let a=BigInt(x-1),b=BigInt(x+1),num=a,den=b,z=0n;
 for(let j=0;j<180;j++){z+=2n*S*num/(den*BigInt(2*j+1));num*=a*a;den*=b*b}
 let tail=2n*S*num*b*b/(den*361n*(b*b-a*a))+1n;
 return [z,z+180n+tail]
}
const [l2,u2]=L(2),[l3,u3]=L(3);
for(let [X,u,p,v,q] of [
 [2000n,65n,41n,84n,53n],
 [2n**71n,10439860591n,6586818670n,103768467013n,65470613321n],
 [2n**72n,114208327604n,72057431991n,103768467013n,65470613321n]]){
 const Ulo=u*l2-p*u3,Uhi=u*u2-p*l3,Vlo=v*l2-q*u3,Vhi=v*u2-q*l3;
 if(u*q-v*p!==1n||Ulo*3n*X<=p*S||Vhi>=0n||Ulo+Vlo<=0n||Uhi*3n*X>=(p+q)*S||7n*p-4n*u<=0n||7n*q-4n*v<=0n)throw Error("certificate");
}
```
The crucial complementarity is with the 7/4 burden: a finite cap on total debt gives an exact finite cap on distinct exits at a guarded height, but no proof yet forces such a cap on all hypothetical escaping orbits.
