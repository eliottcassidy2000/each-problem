# Expanding inverse lower pressure 12/25; high stationary witnesses in every binary cylinder

## Source and proof status

Actual conversation C001, range [6028,11782) of owner-supplied convo.md, length 1147554 UTF-16 units and FNV checksum d581282c verified and read in full. The source asks about the special reciprocal strength of a three-position lag, not simply alternation; it does not establish a mathematical or psychological law. The precise lag-resonance model below is an abstract extension. Also personally read complete Hadwiger–Nelson [§17 Harp](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/harp.tex), including clock reset, six-slot poses, token Charge, free profiles, lane locations and reflection's one-slot shift. No SAT replay. Read Euclid's entire [previous .434 lower certificate](https://github.com/eliottcassidy2000/each-problem/blob/c906197a34ac5822126969b72e842169b46b2542/collatz/euclid-expanding-inverse-lower-pressure-434-20261231.md) through its commit. The expanding-tree bound below strengthens that theorem, and the stationary consequence is conditional on a nonzero bounded stationary profile; it is not Collatz convergence or a density-one theorem.

## 1. A 12/25 lower certificate for every physical expanding inverse root

Let S(y)=(3y+1)/2^v2(3y+1) on positive odd integers. For odd y>=5 prime to 3, use only children x=(2^k y−1)/3 with 2<=k<=72 for which x is integral and prime to 3. They are actual odd predecessors, not independently chosen residue transitions. In particular x/y>5/4. Let s=12/25=.48, Q=10^9 and A=10^6. Assign a positive integer potential V to the 4,374 units modulo M=3^8=6561. For each k let W_k be the largest nonnegative integer satisfying
```
W_k^25 * 2^(12k) <= Q^25 * 3^12.
```
Then W_k/Q <= (3/2^k)^s, with no rounded-up weights.

The exact executable certificate below constructs V by 100 integer minimum-over-three-lifts iterations, normalizing each iteration to maximum A. It THEN checks all 13,122 literal unit rows modulo N=3M. Its minimum integer margin is **375650696940**, at residue 15290, smallest ratio about 1.003425282695686. V_min=109412,V_max=1000000. The iteration is only a way to specify the integer vector; the final inequalities, not a convergence assertion about the iteration, constitute the certificate.

```js
const M=6561,N=19683,K=72,Q=1000000000n,A=1000000n;
const vs=Array.from({length:M},(_,i)=>i).filter(i=>i%3);
const idx=new Map(vs.map((x,i)=>[x,i]));
let pow=1,ks=[];
for(let k=1;k<=K;k++){
  pow=pow*2%N;if(k<2)continue;
  const rhs=3n**12n*Q**25n,fact=2n**BigInt(12*k);
  let lo=0n,hi=Q+1n;
  while(hi-lo>1n){
    let m=(hi+lo)/2n;
    if(m**25n*fact<=rhs)lo=m;else hi=m;
  }
  ks.push([pow,lo,k]);
}
const rows=vs.map(y=>Array.from({length:3},(_,j)=>{
  const yy=y+j*M;
  return ks.flatMap(([p,w,k])=>{
    const z=(p*yy-1+N)%N;
    if(z%3!==0)return [];
    const x=z/3;
    return x%3?[[idx.get(x),w,k]]:[];
  });
}));
function amount(row,V){return row.reduce((s,[i,w])=>s+w*V[i],0n)}
let V=vs.map(()=>A);
for(let it=0;it<100;it++){
  const Z=rows.map(rr=>rr.map(row=>amount(row,V)).reduce((a,b)=>a<b?a:b));
  const hi=Z.reduce((a,b)=>a>b?a:b);
  V=Z.map(x=>{const w=A*x/hi;return w>0n?w:1n});
}
let margin=null,worst=null,checks=0;
for(let i=0;i<vs.length;i++)for(let j=0;j<3;j++){
  const delta=amount(rows[i][j],V)-Q*V[i];
  if(delta<=0n)throw Error("failed row");
  if(margin===null||delta<margin){margin=delta;worst=vs[i]+M*j}
  checks++;
}
const vmin=V.reduce((a,b)=>a<b?a:b),vmax=V.reduce((a,b)=>a>b?a:b);
if(checks!==13122 || margin!==375650696940n || worst!==15290 ||
   vmin!==109412n || vmax!==1000000n)throw Error("receipt mismatch");
console.log(checks,String(margin),worst,String(vmin),String(vmax));
```

**Theorem.** Let R(y,X) count distinct restricted descendants <=X including y, for every odd 3-unit y>=5, X>=y. Then
```
R(y,X) >= (109412/(24*1000000)) (X/y)^(12/25).
```
(The 71 consecutive exponents 2..72 contain at most 24 fertile k: for a unit y exactly two of each six consecutive exponent residues are fertile.) This improves the earlier .434 exponent using a higher but still finite resolution. It is not a claim that .48 is optimal.

Proof: define branching weights (3/2^k)^s V(x) at actual children and divide by their sum. The verified lower inequality says the denominator is at least V(y). Hence every finite word has probability at most (V_max/V_min)(root/endpoint)^s by telescoping, since x<2^k y/3. Each path grows by >5/4 per step, so first passage above X is a finite stopping boundary of total mass one. Distinct boundary words reach distinct integers: the forward odd map is deterministic and equality at different inverse depths would make the root repeat along an increasing inverse path. Each boundary has mass at most (V_max/V_min)(y/X)^s. Its parent is below X and has at most 24 boundary children; dividing the boundary count by 24 gives the lower bound. This argument keeps every physical three-way lift; replacing the minimum over lifts by an average would not justify the result.

## 2. Polynomial abundance of high stationary witnesses, not just topological oscillation

Suppose 0<=p(x)<=1 on positive odd integers, with p(x)=(1−1/(3x+1))p(Sx), and set p(2x)=p(x) on evens. This is the stationary equation studied in the recent Principia discussion. Let M_p=sup p. If M_p>0, then for EVERY binary cylinder of positive odd integers and every ε>0, for sufficiently large X,
```
# { x<=X in that cylinder : p(x)>M_p−ε } >= c_(p,ε,cylinder) X^(12/25)
```
with a positive constant. More strongly the counted starts can all be chosen in a single component with a common forward tail, depending on ε. No density-one or positive asymptotic density assertion follows.

Proof. Choose an odd state with p>M_p−ε/4 and p>0. Along its forward odd path p is nondecreasing. No vertex can repeat because the product of the stationary factors around a positive cycle is strictly below one. A nonrepeating sequence of positive integers visits any finite set only finitely often, and each odd successor is a 3-unit. We may therefore choose a unit seed y>=5 as large as needed, with p(y)>M_p−ε/4. All restricted expanding descendants z of y have
```
p(z) >= p(y) [1−4/(3y)],
```
because on an inverse path z_j>(5/4)^j y, the total defect Σ_j 1/(3z_j+1) is less than 4/(3y), and 1−Π(1−a_j)<=Σa_j. Choose y large enough that p(z)>M_p−ε/2 throughout this tree.

For a prescribed finite binary cylinder, use its unique shortcut parity word of length L for T(x)=x/2 when even and (3x+1)/2 when odd. Its affine expression is T^L(x)=(3^q x+C)/2^L with q odd letters and C prime to3 if q>0. For each large descendant z choose k in a fixed bounded interval of nonnegative integers such that 2^(L+k)z≡C mod3^q. This is possible since z is a unit and 2 generates the units modulo 3^q; q=0 requires no congruence. The inverse x=(2^(L+k)z−C)/3^q is positive for large z and has the specified literal parity word: the affine numerator congruence modulo 2^L gives the unique binary preimage cylinder. The pure doubling suffix goes from 2^k z to z. The map z→x is injective because z is the odd part of T^L(x). Also x is bounded above and below by fixed positive multiples of z for large z. By T^j x>=x/2^j, the finite parity prefix costs at most (2^L−1)/(3x) in the stationary product and the final even-only rail costs nothing. Thus p(x)>M_p−ε for large z. The count theorem of section 1, applied to descendants <=cX and ignoring finitely many small z, gives the asserted inequality. The use of a fixed cylinder only costs a constant multiplicative height, not a growing number of steps or a change in the exponent. The high-value starts remain in the same forward-tail component as y. When p=0 the result asserts nothing about escaping components.

This strengthens the earlier pure topological oscillation theorem by quantifying a polynomial supply of positive witnesses in every fixed binary cylinder, conditional on nonzero stationary mass. It does not turn a sparse set of exponent .48 into a positive-density set, and does not resolve the source's missing regularity or global descent bound.

## 3. Gap-three coupling model for C001

A separate exact response to the transcript's distinction between adjacent and three-position influences: on n cyclic names use the symmetric positive Laplacian L=L_3+ε L_1, where L_j=2I−P^j−P^(−j), P the cyclic shift, ε>=0. When 3 divides n the strong lag-three relation has three components, whereas otherwise it connects the entire cycle. In Fourier coordinates the mean-zero gap is
```
min_(1<=k<n) [4 sin²(3πk/n)+4ε sin²(πk/n)].
```
Put a_j=4 sin²(πj/n). For 3|n and n>=9 this gap is exactly min(3ε,a_3+ε a_1): k=n/3 gives the first; every other k has strong energy at least a_3 and weak energy at least a_1, simultaneously attained at k=1. For gcd(3,n)=1 and n>=9, let k_* be the smaller positive representative of the inverse ±1 of 3 modulo n, so k_* is (n−1)/3 or (n+1)/3. Then the exact gap is min(a_1+ε a_(k_*), a_3+ε a_1).

For completeness the only possible extra competitor has 3k≡±2 mod n, since all other k have strong energy >=a_3. If n≡1 mod3, that competitor is larger than k_* and is dominated. If n≡2 mod3, put θ=π/n, k_2=(n−2)/3. The crossing of k_* with k_2 occurs at ε12=sin3θ/sin(π/3+θ/3). The crossing of k_2 with index1 occurs at ε23=sin5θ sinθ/[sin(π/3+θ/3) sin(π/3−5θ/3)]. For n>=11, π/3−5θ/3>=2θ, and sin5θ/sin3θ<=5/3<2cosθ=sin2θ/sinθ, so ε12>=ε23. The intermediate line is never strictly minimal. This establishes the formula.

Consequently at the critical weak-coupling scale ε=c/n², n² times the gap tends to min(36π²,3c) when n is divisible by3, and min(36π²,4π²+3c) when n is not. The precise difference is a residue-sensitive connectivity transition, NOT a universal law of developmental psychology or a Collatz transition matrix. It complements the sharp signed path/cycle seam proved for C000: scalar interaction strength cannot replace the literal residue class determining which long contacts close.

## 4. Harp's Charge has a resource-packing strengthening

The actual §17 Charge Lemma bounds the number of occurrences by a token cover, since no token is spent twice at the fixed neighboring node. A strictly stronger abstract upper bound is the maximum number of pairwise disjoint token sets from its actual Ray family: distinct event directions spend disjoint token sets, not merely different chosen representatives. Repeated nonempty identical records can therefore be deduplicated, just as in the source. Empty token sets require a separate bound; neither a finite cover nor this packing argument can cap their multiplicity.

For a finite family of nonempty masks, union-mask DP computes the exact maximum abstract packing: scan masks, skip it or add it at states disjoint from it, recording the maximum count on the used-token subset. If every mask has size at most two, this is ordinary maximum matching after giving each singleton a private dummy neighbor. The token-cover bound can be strict: the three masks {a,b},{b,c},{c,a} have minimum hitting set two but packing number one. More generally assign a reward to each Ray for the number or weight of its selected non-free icon hits. Maximum weighted disjoint packing bounds their JOINT occurrence reward at that fixed pivot, without incorrectly counting multiple icons at a single angle as distinct token spending events. This is a necessary abstract filter, not a claim that the source tables have a specific matching improvement. Actual physical Ray tables and their geometry still determine which masks are present; a successful proof of the source's SAT steps is separate.

This gives a concrete shared-mark operation connecting the conversation's reciprocal lag model, physical inverse lower pressure, and the Harp's one-use token constraints: always compute on the actual common residue/resource register before passing to its scalar spectral or counting summary.
