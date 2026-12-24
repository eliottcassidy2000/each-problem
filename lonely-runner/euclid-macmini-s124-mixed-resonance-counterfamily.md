# S124: mixed-resonance counterfamily to coordinatewise spread-free glue

Pass 188, final-index3899. [THM924](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-924-vmax-glue-assembled.md), [literal S124 script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/vmax_glue_largespread_macmini_S124.py). Audit the source's own density definition: ρ_K is midpoint-grid average of F(x)=1[x∈G_P]1[max gap {e_i x mod1}>2/7]; ρ* is the continuous integral of the same F. The source claims coordinatewise nonresonance suffices for uniform O(1/V) error. **A mixed relation survives despite all nonzero individual coordinates avoiding every fixed finite set of small-denominator rationals.** This does not refute a strengthened all-character nonresonance assumption or LRC.

Roots S119 annihilator lattice (actual relation not individual modes), S123 two-clock parity capacity, S124 near-dilate tile, S117 named pin. Peer Kaczynski S275 prime-safe phase bank, Abel projected lattice distribution, and Gauss S20 critical-group bicycle cross-couplings independently highlight the same need for joint phase information.

## Explicit family
Take V=3m, a=floor(m/√2), E={0,a,a+m,a+2m}, and P={1,2,3} (exact source P). Let m→∞ through primes. Each nonzero e/V approaches one of the distinct irrationals α,α+1/3,α+2/3 with α=1/(3√2). In particular each stays bounded away from any *fixed finite set* of rational numbers, and its reduced denominator is at least m for all sufficiently large primes m (since 0<a<m). Yet the differences (e_2−e_1)/V and (e_3−e_2)/V equal 1/3 identically.

At grid x_j=(j+1/2)/V, the three nonzero phases are exactly a rotated equally spaced triple on the circle. The zero phase can split at most one of their three gaps of length 1/3, leaving two gaps of length 1/3>2/7. Thus the gap predicate is always true, and ρ_K is exactly the midpoint sampling of G_P. Its limit is |G_P|=29/42 (count 58 out of 84 equal intervals; endpoints at multiples 1/84). This remains true if P is any fixed finite core of positive measure.

By contrast, (x, ax mod1, mx mod1) converges in distribution to Haar on T³ for uniform x∈[0,1]. For every nonzero integer character (h0,h1,h2), integral is zero whenever h0+h1 a+h2 m≠0. If h1 or h2 is nonzero, irrational a/m→1/√2 forces that inequality eventually (otherwise h1/√2+h2=0); if both zero then h0 nonzero. Approximation by trigonometric polynomials gives weak convergence to Haar. The fixed core and the max-gap condition have boundary in finitely many measure-zero affine hyperplanes in T³; hence their integrals converge. Write s=ax, t=mx, independent uniform phases in the limit, and consider {0,s,s+t,s+2t}.

The continuous *bad* phase mass (max gap≤2/7) is exactly 1/98. By reflection t can be restricted to [0,1/2] with density 2. Before adding 0, the rotated three-point AP has gaps t,t,1−2t. If t>2/7 there are two long gaps, so inserting 0 cannot repair both. When t≤2/7, the gap 1−2t≥3/7 must be split by 0 into two lengths ≤2/7, possible precisely at t≥3/14. The admissible s measure then is 4/7−(1−2t)=2t−3/7. Integrate 2∫_{3/14}^{2/7}(2t−3/7)dt=1/98. Thus
 ρ* → (29/42)(97/98),
 ρ_K−ρ* → 29/4116 >0.
Consequently no spread-free O(1/V) discrepancy follows from avoiding fixed bounded-denominator resonances in each coordinate. The literal Appendix threshold (no rational approximation within 1/(qQ0) for q≤Q0) also needs careful interpretation because Dirichlet approximation ensures such an approximation at that scale; a genuinely useful criterion must be formulated on characters and on the actual indicator, not an empty coordinatewise condition.

A second point about branch3: one offset of period q does not make the other offsets or the core G_P periodic in j with that q. The grid phase vector's common period (without the core) is V/gcd(V,e_1,…,e_k); core sampling can retain additional variation even when all phase coordinates share a small q. It must be counted on the coupled period, not dropped.

## Exact finite checks
m=31,101,251,503,1009; exact midpoint counts 64/93,210/303,520/753,1042/1509,2090/3027. Exact continuous masses 515395/756462,2677015/3915366,288718303/422323062,6976048937/10207132530,56392649695/82518568734. Differences tend toward .007045675…; last .00705913946. The following exact event method (44,228 cells) uses rational breakpoints e-differences with residue 0,2/7,5/7, and P-core endpoints, sufficient because within an open cell phase order and all threshold signs are constant. Midpoints evaluated by integer residues; sum lengths via BigInt rational arithmetic. For these moderate m all phase integers fit safe exact number range.
```js
const bg=(a,b)=>b?bg(b,a%b):a<0n?-a:a;
function exact(m){
 let V=3*m,a=Math.floor(m/Math.sqrt(2)),E=[0,a,a+m,a+2*m],ev=[[0,1],[1,1]],D=new Set();
 for(let i=0;i<4;i++)for(let j=0;j<i;j++)D.add(E[i]-E[j]);
 for(let d of D)for(let k=0;k<d;k++)for(let r of [0,2,5])ev.push([7*k+r,7*d]);
 for(let u of [1,2,3])for(let k=0;k<u;k++)for(let r of [1,13])ev.push([14*k+r,14*u]);ev.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
 const good=(x,y)=>{if(![1,2,3].every(u=>{let r=u*x%y;return 14*Math.min(r,y-r)>=y}))return false;let p=E.map(e=>e*x%y).sort((a,b)=>a-b);return 7*Math.max(p[1]-p[0],p[2]-p[1],p[3]-p[2],y+p[0]-p[3])>2*y};
 let num=0n,den=1n,count=0;
 for(let i=0;i<ev.length-1;i++){let [x,y]=ev[i],[s,t]=ev[i+1],n=s*y-x*t,d=y*t;if(!n)continue;count++;if(good(x*t+s*y,2*y*t)){num=num*BigInt(d)+den*BigInt(n);den*=BigInt(d);let g=bg(num,den);num/=g;den/=g}}
 let k=0;for(let j=0;j<V;j++)k+=+good(2*j+1,2*V);
 return {m,V,a,rhoK:[k,V],rhoStar:[String(num),String(den)],cells:count}
}
for(let m of [31,101,251,503,1009])console.log(exact(m))
```

## Repaired research target
In the AP sampling Fourier average, the character indexed by h∈Z^k contributes exactly zero unless V divides h·E, in which case the midpoint phase is (-1)^(h·E/V). Continuous orbit average instead retains h·E=0. With P-core harmonics include their integer frequency h0. Thus the correct discrepancy obstruction is new ALIASES h0+h·E∈VZ\{0}, with sign, and the Fourier truncation error (the source's k/H term cannot be silently absorbed in C/V at fixed H). The family above has character (−1,1,0) with value V/3 and its third multiple aliases; also the direct phase difference tells precisely what local grid retains. A viable finite-VMAX proof must separate bounded genuine relation modules, mixed rational resonances, and growing alias frequencies, with appropriate boundary-neighborhood control. This pass is a counterexample to the stated coordinatewise transfer, **not** a counterexample to lonely runner or to a separately proved restricted branch.
