# Polynomial-degree cyclotomic Gram de-cancellation

Archive rotation 5872, first checkpoint. Source [integral diagonal twist](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_sparse_samples_and_gram_twists_20261208/GRAM-TWIST.md) and companion [sparse Riesz](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_sparse_samples_and_gram_twists_20261208/SPARSE-RIESZ.md). Adjacent [rooted tree](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_rooted_tree_deficit_20261208) and [Vitali late transport](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_vitali_late_transport_atlas_20261208). Structural inputs: [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-integral-lattice), [joint norm-slot transport](../gauss-circle/hadamard-archive-5864-norm-slot-valuation-transport.md), [CRT survivor board](hadamard-archive-5870-optimal-crt-sieve-pin-shifts.md), and [tree tensor interactions](hadamard-archive-5871-root-tree-sharp-collision-and-tensor-log.md). The old twist used superincreasing exponents and enormous cyclotomic degree to avoid cancellation. Replace two separate expensive precautions by a single polynomial-sized simultaneous receiver.

## The theorem

Let a finite list of full-column-rank matrices over a totally real or CM number field have at most N rows and column ranks at most d. Let H count all marked (matrix, finite place) constraints; H>=1. At each constraint normalize the Cauchy-Binet determinant by the minimal valuation m_p of its nonzero maximal-minor norm products, exactly as in the source. There exists a single positive integral diagonal cyclotomic twist
 W_i=2+zeta^b_i+zeta^(-b_i)
where 1<=b_i<=R=HN+1, and zeta has odd prime order ell among the first HD+H+1 odd primes, D=2dR. At every marked place and ALL its extensions the new Gram determinant has valuation exactly m_p; the extension is unramified there and all conjugates satisfy 0<W_i<=4. In particular the extension degree is bounded by a polynomial in H,N,d (using the usual prime-index bound ell=O((HD+H)log(2+HD+H))), **independent of residue field sizes**. The normalized archimedean log-det cost remains d log4. With constant 3 in place of 2, the same degree bound yields 1<=W_i<=5 and the source's two-sided ratio bound.

This solves the cyclotomic DEGREE issue for a finite list of specified local minimum constraints, not the GRH comparison-lift problem.

## Proof: simultaneous isolation

For constraint h let F_h be the family of subsets of rows whose maximal-minor norm product achieves the local minimum. It is nonempty. We need one weight vector such that every F_h has a unique maximum total weight. Pick b_i independently uniformly in [1,R]. Conditional on all weights except b_i, the highest sum among sets containing i minus that among sets excluding i is an affine function of b_i with slope 1, unless one subfamily empty (then no tie). At most one integer value permits a tie. If there were two distinct maximum sets in F_h, some i in their symmetric difference would exhibit exactly such a tie. Hence the failure probability for family h is at most N/R. Union bound over H gives HN/R<1, so one common bank exists. This is the elementary isolation argument, and can be deterministically searched over the finite weight cube if needed; no efficient search claim is made.

At each constraint divide the Cauchy-Binet Laurent polynomial by the local minimum uniformizer power and reduce. The resulting polynomial is nonzero because its surviving subset of largest exponent sum is isolated and contributes a unique highest Laurent monomial with leading coefficient its nonzero normalized minor product. After multiplication by Z^(dR) (or use the actual rank in place of d), this is a nonzero polynomial of degree <=D. No binary superincreasing weights are needed.

## Proof: eliminate the need for large residue extension degree

For each such normalized nonzero polynomial over the residue field, there are at most D roots in its algebraic closure. Among them each nonzero root has at most one multiplicative order that is prime. Consequently at most D odd prime orders can have ANY primitive root that is a zero of this polynomial. Across H constraints there are at most HD bad orders. Also forbid all residue characteristics of the marked places (at most H more). Among the first HD+H+1 odd primes at least one ell is not forbidden. It is not necessary that ord_ell(Np) exceed the polynomial degree, the unnecessarily expensive condition in the old proof.

At any prime above a marked place the reduction of a primitive ell-th root of unity is still primitive (ell differs from its residue characteristic). The extension is unramified at the marked places by cyclotomic unramifiedness away from ell. No primitive ell-root in the algebraic closure is a root of the normalized polynomial by construction. The valuation of the Gram determinant therefore equals m_p at every extension. The bound on degree follows because adjoining zeta has degree at most ell-1. One may in fact adjoin only its real part, since all weights belong to the real subfield. Positivity and the uniform upper bounds at every archimedean embedding follow from 2+2 cos(2pi k b_i/ell), which is positive for odd ell. Cauchy-Binet or positive-form monotonicity yields the stated archimedean comparison.

## Simpler weights in genuine matroid cases

When the involution fixes a marked place (in particular for rational integral matrices), valuations of norm products are twice those of the individual minors. The surviving minimum subsets form the bases of a representable matroid: multiply the columns by an invertible local-field matrix to put the column lattice in saturated integral form, whose reduction has full rank; a common determinant multiplier shifts all minor valuations equally and the minimal minors are exactly the nonzero reduced maximal minors. A fixed strictly increasing weight b_i=i has unique maximum-weight basis in any matroid by the greedy exchange theorem (distinct weights). Therefore for these constraints even the isolation random search is unnecessary: R=N suffices, D=2dN, and the same prime-order argument chooses ell from the first 2HdN+H+1 odd primes.

This last simplification is NOT silently extended to a CM place exchanged with a different place by conjugation: the local norm-product valuation is then a sum of two marked minor valuations. The general simultaneous isolation proof works for arbitrary nonempty surviving families and repairs precisely that issue.

## Exact finite test of the unramified order criterion

Run the following integer-polynomial check on 100 reproducible rational matrices of size 5x2 with p=2,3,5,7. At each mark check unique top-weight surviving basis with b_i=i, form normalized Laurent polynomial by Cauchy-Binet, multiply by Z^10 and test gcd with Phi_ell over F_p. Found simultaneous orders 11,13,17, maximum 17. All 400 constraints verified; the proof above is independent of this small degree.
```js
let seed=2026;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8}
function val(a,p){if(a===0)return Infinity;let k=0;while(a%p===0){a/=p;k++}return k}
function trim(a){while(a.length&&a.at(-1)===0)a.pop();return a}
function mod(x,p){return (x%p+p)%p}
function rem(a,b,p){a=a.slice();let inv=1;while(b.at(-1)*inv%p!==1)inv++;
 while(a.length>=b.length&&a.length){let k=a.length-b.length,c=a.at(-1)*inv%p;
 for(let j=0;j<b.length;j++)a[j+k]=mod(a[j+k]-c*b[j],p);trim(a)}return a}
function gcd(a,b,p){a=trim(a.slice());b=trim(b.slice());while(b.length){let c=rem(a,b,p);a=b;b=c}return a.length-1}
let checks=0,max=0;
for(let trial=0;trial<100;trial++){
 let V=Array.from({length:5},()=>[rand()%9-4,rand()%9-4]),I=[];
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let d=V[i][0]*V[j][1]-V[i][1]*V[j][0];if(d)I.push({i:i+1,j:j+1,c:d*d})}
 if(!I.length)continue;
 let bank=[];
 for(let p of [2,3,5,7]){
  let m=Math.min(...I.map(t=>val(t.c,p))),b=I.filter(t=>val(t.c,p)===m),top=Math.max(...b.map(t=>t.i+t.j));
  if(b.filter(t=>t.i+t.j===top).length!==1)throw Error("isolation");
  let Q=Array(21).fill(0);
  for(let x of I){let c=mod(x.c/p**m,p);
   for(let [e,u] of [[-x.i,1],[0,2],[x.i,1]])for(let [f,v] of [[-x.j,1],[0,2],[x.j,1]])
    Q[10+e+f]=mod(Q[10+e+f]+c*u*v,p);
  }
  if(!trim(Q.slice()).length)throw Error("zero");bank.push({p,Q});checks++;
 }
 let ell=[11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97].find(l=>bank.every(({p,Q})=>gcd(Q,Array(l).fill(1),p)===0));
 if(!ell)throw Error("order");max=Math.max(max,ell);
}
console.log(checks,max);
```

The finite spectrum carries the actual marked minors, not only a scalar rank. This gives an honest polynomial-degree finite-place comparison gadget for the arithmetic tensor/absolute-shtuka project, but no compatible global family of comparison lifts or bound on unmarked denominator primes follows. Those remain separate mathematical requirements.
