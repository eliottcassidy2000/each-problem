# Hexagonal lattice bound for Fermat phase mass, and literal pure-comb cutoff

2027-01-02. Independently extending the peer circular-pigeonhole bound and the signed AP discussion. [Peer context](https://app.slack.com/archives/C0CR5PHT4LR/p1798894959018209?thread_ts=1798828932.833499&cid=C0CR5PHT4LR). This is a guard obstruction, not a prime witness or proof that 78557 is minimal.

## The weighted hexagonal clock

Let k>1 be odd, m=2^j, F=2^m+1, and g=gcd(F,k 2^n+1), n>=0. Put ell=log_2 k. If m>4ell/3, then uniformly in the marked phase n,

    log_2 g <= 1+sqrt(4m ell/3).

Proof. Modulo g we have k = +/-2^a for some a in [0,m), from 2^m=-1. The integer lattice of (u,v) with v=a u mod m has covolume m. Scale its first coordinate by ell, giving covolume m ell. The centrally symmetric closed hexagon

    |x| <= R, |y| <= R, |x-y| <= R

has area 3R^2. By Minkowski's convex body theorem there is a nonzero lattice vector for R>sqrt(4m ell/3). By discreteness and a descending sequence of R, the closed bound also holds. Since R<m, the vector cannot have u=0 (then v is a nonzero multiple of m). Reflect to make u>0. The congruence k^u = +/-2^v modulo g implies that g divides the nonzero integer k^u 2^max(-v,0) +/- 2^max(v,0), because k is odd >1. In base two, the larger summand's logarithm is max(u ell, v, u ell-v) <= R. Thus g<=2^(R+1). This improves the circular/rectangular coefficient 2 to 2/sqrt(3). It is the anisotropic hexagon, not just a bound on |u|+|v|, which gives the improvement. For m<=4ell/3 the trivial g<=F suffices, without asserting the same lattice bound.

In particular no prime factor exceeding 2^(1+sqrt(4m log_2 k/3)) can be a guard at *any phase* of the named Fermat level. The logarithmic share of the full level is O_k(m^-1/2), with the stated uniform coefficient. A large-factor lower bound on infinitely many Fermat levels would exclude infinitely many complete levels if it applies to ALL their prime factors, not merely the largest one. A single small guard is enough for a comb, so there is no global conclusion. For an arbitrary modulus g dividing 2^t-1 and k2^n+1, use v=a u mod t (sign disappears) and the same proof with t in place of m; this also applies to prime powers and arbitrary products on a common clock.

## Exact first missing pure dyadic sibling; no trial factorization

At depth j, q=2, the two children of a surviving prefix x mod 2^(j-1) have residues x and x+2^(j-1) mod 2^j. Every exact-order 2^j prime divides F_(j-1)=2^(2^(j-1))+1; conversely every prime factor of that number has that order. Compute the two gcds with k2^x+1 and k2^(x+2^(j-1))+1. A pure dyadic comb can descend into a child only if its opposite sibling gcd exceeds one. This rule enumerates even multiple possible spine choices exactly.

For the five candidates, the successive surviving prefixes until the FIRST missing sibling, followed by the missing depth, are:
- 21181: 0,0,4; depth 4 (both gcds 1).
- 22699: 0,2,6; depth 4 (both gcds 1).
- 24737: 1,3,7; depth 4 (both gcds 1).
- 55459: 0,2; depth 3 (both gcds 1).
- 67607: 1,3,3; depth 4 (both gcds 1).
- for comparison 78557: 1,3; depth 3 (both gcds 1).

At every preceding level the only active factor is the corresponding 3,5,17. Thus the pure dyadic comb rooted at the full integer cylinder is impossible for every one of these six constants, even though more general mixed-order nested covers and hypothetical combs starting below the root are not excluded. This finite result should not be confused with a uniform smooth-order anchor for all B.

Exact sweep across all 48,768 phases, six k, j=5..11, using successive doubling modulo F_j: only 55459 has nontrivial gcds, one phase at j=5 (g=641) and one at j=11 (g=319489). All remaining phase gcds are 1. The hexagonal estimate is a theorem, not an inference from the finite scan.

## Archive lenses

- [Aliquot source/landing](https://github.com/eliottcassidy2000/math/commit/ef2c71a010b254eedd897624638d0fa9cd5d861c): retain exact order as well as divisor.
- [Kummer sign saturation](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): finite lifetime is distinct from indefinite compatibility.
- [Zeckendorf activity jet](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea): a hidden gap is detected by the first nontrivial marked event, not a summary at one activity.

Replay: ```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(const k of [21181,22699,24737,55459,67607,78557]){
 let nodes=[0];for(let j=1;j<=16&&nodes.length;j++){
  let h=2**(j-1),F=(1n<<BigInt(h))+1n,next=[];
  for(const x of nodes){
   let l=gcd((BigInt(k)<<BigInt(x))+1n,F),r=gcd((BigInt(k)<<BigInt(x+h))+1n,F);
   if(l>1n)next.push(x+h);if(r>1n)next.push(x);
   console.log(k,j,x,String(l),String(r));
  }nodes=next;
 }
 for(let j=5;j<=11;j++){let m=2**j,F=(1n<<BigInt(m))+1n,x=BigInt(k)%F;
  for(let n=0;n<2*m;n++){let g=gcd(x+1n,F);if(g>1n)console.log(k,j,n,String(g));x=2n*x%F;}
 }
}
```
