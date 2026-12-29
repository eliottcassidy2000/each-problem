# Odd-prime golden basins: sharp four-tail limit and a Gaussian binomial law

This extends [Euclid's marked dyadic basin normal form](https://github.com/eliottcassidy2000/each-problem/commit/35447f166c851573f2303f04532219adeca184c9) using the actual two-embedding rectangle argument in [Euclid's preceding proof](https://github.com/eliottcassidy2000/each-problem/commit/23990721249fb27f9cbee84b1fe3336847c6f205). The input is the finite ambiguity graph of the integer-base Zeckendorf digit observer, not a Collatz orbit. Let α=φ^−1, β=2α−1=√5−2, and u=−φ.

## Complete marked primitive prime-power shell

Let M=p^a, p odd, and restrict to residues in Z[φ]/M of common p-valuation zero that are reached from scalar residues. By the canonical two-embedding argument, each scalar unit orbit under u has a distinct periodic component; each residue in that orbit has one canonical representative. Every positive scalar threshold j/M (0<j<Mα and p∤j) has its own disjoint transient chain of length

    L(j,M)=1+2 min{t≥0: φ^(2t) j/M>α³},

before entering the component. Negative thresholds already lie in the canonical rectangle. The chain attachment sites are distinct, since the last transition into the rectangle is the same injective one-branch affine map on all positive-conjugate chains and those pre-entry points are distinct. This last argument also works beyond dyadic moduli.

Let r be the smallest positive exponent for which u^r is scalar mod M and let c=u^r in (Z/M)*. Its order q is the size of the scalar subgroup of <u>. The full primitive period is rq. The norm of u is −1, so c²=(−1)^r and c⁴=1; therefore q=1,2,4. The scalar intersections of a given cycle are precisely the coset j<c> in (Z/M)*; there are φ_Euler(M)/q cycles. All component tails, with their lengths and all attachment phases, are recoverable by testing these q scalar representatives. In particular an odd-prime component has **at most four tails**, and this maximum can really be attained.

The same upper bound four holds for any odd reduced modulus, since the cyclic scalar subgroup still has exponent dividing four. The following detailed histogram uses the prime-power hypothesis (so the unique nontrivial square root of 1 is −1).

Put I=(M(1−α),Mα), and let C count units j in I.
* q=1: there is one orbit per unit, with one tail iff j<Mα.
* q=2: c=−1, so each pair {j,−j} produces at least one tail. There are exactly C/2 two-tail components; all others have one.
* q=4: c²=−1, so each component has the two opposite pairs {j,−j} and {cj,−cj}. Define J=#{unit j∈I : cj mod M∈I}. If N_j denotes the number of components carrying exactly j tails, then

      N4=J/4,
      N3=(C−J)/2,
      N2=φ_Euler(M)/4−N3−N4.

  Each opposite pair provides at least one tail, with an additional tail exactly when both members are central (I). Hence these formulas simply count two paired binary marks. Four-tail components have four one-step tails, since 1−α=α²>α³. Their four attachment phases are exactly r steps apart. No independence hypothesis has been used.

At M=37, c=6,r=19, q=4. The orbit {15,16,22,21} is fully central and gives four tails at quarter-period spacing in its 76-cycle. Across prime powers M<37, no component has four; the full exact replay below includes this range. At M=125 the corresponding named orbit is {56,67,69,58}. These are actual scalar-address witnesses, not just an aggregate state count.

## Gaussian lattice controls the formerly unmarked coupling

On the q=4 branch the two-dimensional lattice

    Λ = {(x,y)∈Z² : y≡cx mod M}

has covolume M, and multiplication by i preserves it because c²≡−1. Thus it is an ideal of Z[i], which is Euclidean, hence principal. Its generator has squared length M. The count in the square I×I accordingly equals β²M+O(√M), uniformly in rotation: a square fundamental tile has side √M, and only O(√M) tiles intersect the boundary of our side-βM square. If a≥2, points with p|x have p|y, forming p times the corresponding lattice at modulus M/p, of covolume pM. Their count is β²M/p+O(√(M/p)+1). If a=1 the only nonunit residue pair is (0,0), outside the square (replacing the main subtraction by O(1) suffices). Consequently

    C=β φ_Euler(M)+O(1),
    J=β² φ_Euler(M)+O(√M).

Therefore as M grows along q=4 prime-power shells the distribution for a **uniform periodic component** is

    Prob(K=2)=(1−β)²+O(M^−1/2),
    Prob(K=3)=2β(1−β)+O(M^−1/2),
    Prob(K=4)=β²+O(M^−1/2).

This is a genuine 2+Bin(2,β) limit, not an independence assumption on the two correlated finite marks. The square-lattice boundary estimate supplies the missing quantitative independence. The 2D geometry is specifically Gaussian, unlike the real golden extension and its interval state count.

There are unbounded examples with q=4: M=5^a. Mod5, u has projective order5 by inspection, and u^5=−3−5φ has coefficient valuation exactly1. For scalar unit A and b divisible by5^k with valuation k≥1, the coefficient of φ in (A+bφ)^5 has valuation k+1: its first term is 5A⁴b, while all terms of higher binomial degree have higher valuation. Raising to an exponent prime to5 preserves k. Hence r=5^a is odd and c²=−1, q=4 at every such rung. In particular the limiting 4-tail frequency β²=9−4√5≈0.055728 is positive. Compare actual histograms (N2,N3,N4): 5 gives (0,1,0), 25 gives (3,2,0), 125 gives (14,10,1), 625 gives (74,43,8), 3125 gives (366,223,36).

## Replay

Exact integer sign comparison and modular orbit traversal, 112,538 scalar units over odd prime p<500 and powers M≤10000:
```js
function sg(a,b){
 let A=2*a+b;
 return A===0?Math.sign(b):b===0||Math.sign(A)===Math.sign(b)?
   Math.sign(A):Math.sign(A*A-5*b*b)*Math.sign(A);
}
function calc(M,p){
 let a=1,b=0,r=0;
 do{[a,b]=[(M-b)%M,(2*M-a-b)%M];r++;}while(b!==0);
 let c=a,q=1,z=c;
 while(z!==1){z=z*c%M;q++;if(q>4)throw Error(M);}
 let hist=Array(5).fill(0),seen=new Set,central=0,joint=0;
 const mid=j=>sg(j-2*M,M)>0&&sg(j+M,-M)<0;
 const pos=j=>sg(j+M,-M)<0;
 for(let j=1;j<M;j++)if(j%p){
   if(mid(j)){central++;if(mid(j*c%M))joint++;}
   if(seen.has(j))continue;
   let K=0,t=j;
   do{seen.add(t);K+=Number(pos(t));t=t*c%M;}while(t!==j);
   hist[K]++;
 }
 return {M,p,r,c,q,hist,central,joint};
}
let total=0,first=Infinity;
for(let p=3;p<500;p+=2){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))continue;
 for(let M=p;M<=10000;M*=p){
   let o=calc(M,p);total+=M-M/p;
   if(o.q===4){
     if(4*o.hist[4]!==o.joint||2*o.hist[3]+4*o.hist[4]!==o.central)throw Error(M);
     if(o.hist[4])first=Math.min(first,M);
   }
   if(o.q===2&&2*o.hist[2]!==o.central)throw Error(M);
 }
}
console.log(total,first); // 112538 37
```

Three archive lenses opened: [prime-wheel Gaussian CRT current](https://github.com/eliottcassidy2000/math/commit/9fe674c0dd4dad5ffcae18ca43498774b1605c17) for the explicit imaginary rotation register; [two Petersen vertex-seam law](https://github.com/eliottcassidy2000/math/commit/e3b9c3a1860ed45f9f8ef1f476a52dc109a8f7b4) as a foil where equal marginals do NOT determine the coupling; [tame Gaussian deletion-depth bank](https://github.com/eliottcassidy2000/math/commit/d4211785cf2b40e1250a2f242e9d486b3781acb2) as a parallel for retaining prime-power depth. The current result derives a square-lattice limit with finite marked component formulas. It does not prove Hardy's circle discrepancy conjecture (our elementary perimeter error is not a subperimeter discrepancy), Collatz, or prime Hamilton coverage. A next problem is the composite-modulus mixed-sign coset law and sharper discrepancy of the two central marks.
