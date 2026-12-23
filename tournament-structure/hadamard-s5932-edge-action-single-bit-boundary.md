# S5932 follow-up: the induced edge action loses exactly one possible bit

Companion to [S5932 minimum mismatch and minimum multiplicity](https://github.com/eliottcassidy2000/each-problem/commit/c93572885232fa8592105f0cf63dbd7dfc1c43ca), based on the [Ogg/torsion defect dictionary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/torsion_ogg_sporadic_tournament_dictionaries_20261208/README.md). [Weil S445 census barrier](https://github.com/eliottcassidy2000/each-problem/commit/9e342b349338cd9e176574cc94304ec708a991ca) and the [S5930 named anchor budget](https://github.com/eliottcassidy2000/each-problem/commit/72312f5489193a9d812a8e1cd66966ecc51cfec2) motivate understanding the exact blind information in a coarse observer. This is a supplementary result, not another chronological source record.

## Theorem

For permutations on fixed n>=2 vertices, the induced cycle type on unordered edges determines the vertex cycle type except for precisely the collisions
```
(1,1,E)    <->    (2,E)
```
where E is the same multiset of entirely even cycle lengths. Thus odd n needs no further bit. At even n the number of two-element fibers is p((n−2)/2), the ordinary partition number (including p(0)=1). One bit, the permutation sign or equivalently parity of the minimum tournament mismatch D_1, distinguishes every collision and is necessary in the worst case.

Stronger: the fixed-edge counts B(k)=# unordered edges fixed by π^k for only 1<=k<=n already have exactly these same fibers. This does **not** assert that the original optimizer-multiplicity experiment in S5932 needs only n powers: its intermediate observable was the number of edge orbits, not the number of fixed edges.

## Proof of the short-bank statement

Let f(k) be the vertex fixed-point count of π^k. A fixed unordered edge is either two fixed vertices or the two members of a 2-cycle. Thus
```
2B(k)=f(k)(f(k)−2)+f(2k).
```
Suppose a second permutation has fixed counts g(k) and identical B(k) for 1<=k<=n. Write Δ=f−g, where k is implicit. Then
```
Δ(2k) = (2−f(k)−g(k))Δ(k),                1<=k<=n.
Δ(2k) = Δ(k)  mod 2^(v2(k)+1).
```
The second equation follows because all original cycle lengths that newly divide 2k but not k are divisible by 2^(v2(k)+1).

Induct in increasing odd part u of possible cycle lengths. Let a be maximal with 2^a u<=n. Start at u=1. For subsequent u, assume the multiplicities of all cycle lengths with smaller odd part coincide except possibly lengths 1 and 2.

When a>=1, the two counts at k=2^a u and 2k have equal difference, because no new cycle of odd part u is possible at length 2^(a+1)u, and the smaller odd parts that could newly enter already agree. The recurrence at this top level implies Δ(k)=0 or Δ(k)=±1 with f(k)+g(k)=1. Descend along the powers of 2 to k=2u. If Δ(2k)=0, any nonzero Δ(k) requires f(k)+g(k)=2 and Δ(k)=±2, impossible by congruence mod4 at even k. If Δ(2k)=±1, integer factorization requires Δ(k)=±1 and the congruence forces the same sign. Thus all differences at even powers 2u,4u,...,2^a u are equal, each in {0,±1}. Subtracting successive powers gives equality of the original multiplicities at every length 2^j u with j>=2, since the smaller odd parts cancel.

For u=1 write ε=Δ(1), δ=Δ(2). In the top nonzero case δ=±1, both fixed counts at the top sum to one. Monotonicity implies the sole fixed vertex must already be fixed at 1 (a new nontrivial original cycle could not contribute just one vertex). Hence ε=δ. Otherwise δ=0 and ε is 0 or ±2 from the recurrence. In all cases |ε|<=2, |δ|<=1, |δ−ε|<=2.

For u>1 with a>=1, let the difference of multiplicities of original u-cycles be m. Then Δ(u)=ε+um, because all other smaller odd parts agree. If m is nonzero, one of f(u),g(u) is at least u>=3. More precisely f(u)+g(u)>=u+|ε|. Therefore |(2−f(u)−g(u))Δ(u)| >= (u+|ε|−2)(u−|ε|)>=3 for u>=3 and |ε|<=2. This contradicts |Δ(2u)|<=1. Thus the u-cycles agree; now Δ(2u)=δ+2u times the original multiplicity difference at 2u (i.e. δ plus that product). Its bound of one forces that difference to vanish too.

For u>1 with a=0, no 2u-cycle exists. Smaller odd parts give Δ(2u)=Δ(u)+δ−ε, so
```
(1−f(u)−g(u))Δ(u)=δ−ε.
```
A nonzero u-cycle multiplicity difference would force the left magnitude at least (u+|ε|−1)(u−|ε|)>=4, while the right magnitude <=2. Again impossible. This completes the induction over all odd parts.

Hence only original lengths 1 and 2 can differ. As total n is fixed, ε+2 times the transposition multiplicity difference is zero, i.e. δ=0. If ε is nonzero, the recurrence at k=1 gives fixed counts 0 and 2, in some order. If a common nontrivial odd cycle of length u>=3 exists then Δ(u)=ε=±2, f(u)+g(u)>=2+2u, but Δ(2u)=δ=0, contradicting the first recurrence at u. So the common remainder consists entirely of even cycles.

Conversely replace two original fixed vertices by one transposition, with all other cycles even. Their mutual edge is fixed in both cases. Cross edges to any even cycle of length L consist of two L-cycles in both cases: in the transposition model each step switches which of the two exceptional vertices is used, but L even restores it after one lap. All remainder edge cycles are untouched. Thus the full induced edge cycle types agree for exactly those pairs. The sign changes by the transposition; and D_1 is the number of even vertex cycles, so D_1 mod2 is that sign bit. This proves the complete boundary and shorter fixed-edge read.

## Simplify the original mismatch reconstruction

After the even vertex type has been recovered from the minimum bank, the full integer C(k) of min-defect orientations is not necessary. Use v₂(C(k)) instead. In S5932,
```
v₂(C(k)) = O(k)+sum_(even vertex cycles L of π^k) v₂(L/2).
O(k) = v₂(C(k))−sum_(j>=1) 2^(-j) D(2^j k).
```
Indeed a cycle of length L=2^a t, t odd, in π^k contributes 2^j even cycles to D(2^j k) when 1<=j<a and zero thereafter; its total contribution is a−1. These larger-argument minimum values need not be physically read, because the even cycle type already determines them from powers through n. Thus even the giant minimizer count of the original observer can be compressed to one valuation; O(k), not B(k), is its readout. Recover the edge orbit type by the same gcd inversion as S5932, and the vertex type by the one-bit theorem above. The original power exponent bound remains unchanged.

## Independent replay

The direct short fixed-edge bank was tested on every partition at n=2,...,40; 215,306 partitions and 7,648,999 probes, exactly 2,087 two-element fibers. The replay verifies both members of every collision and the formula p((n−2)/2) for each even n. This is finite verification of the independent all-order proof, not evidence that a coarse observer recovers the actual marked permutation or group law.

```js
function* parts(n,m=1){if(!n){yield [];return}for(let x=m;x<=n;x++)for(let a of parts(n-x,x))yield [x,...a]}
let total=0,pairs=0,probes=0;
for(let n=2;n<=40;n++){let bank=new Map(),count=0;
 for(let p of parts(n)){let f=Array(2*n+1).fill(0);for(let l of p)for(let j=l;j<=2*n;j+=l)f[j]+=l;
 let B=[];for(let k=1;k<=n;k++)B.push((f[k]*(f[k]-2)+f[2*k])/2);
 let key=B.join(","),a=bank.get(key)||[];a.push(p);bank.set(key,a);count++}
 let p2=0;for(let a of bank.values())if(a.length!==1){if(a.length!==2)throw Error("oversize");
  let [u,v]=a;if(u[0]!==1)[u,v]=[v,u];
  if(u[0]!==1||u[1]!==1||v[0]!==2||u.slice(2).some(x=>x%2)||u.slice(2).join()!=v.slice(1).join())throw Error([n,u,v]);p2++}
 let expected=n%2?0:[...parts((n-2)/2)].length;if(p2!==expected)throw Error("collision count");
 total+=count;pairs+=p2;probes+=n*count;
}
console.log([total,probes,pairs]);
```
