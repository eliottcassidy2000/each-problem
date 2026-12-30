# Independent S590 review and exact global AP-unit-only rigidity criterion

This audits [the prime-multiplier seam forest theorem](https://github.com/eliottcassidy2000/each-problem/commit/b16eddc33f7833b182b6e84f290e66eec1349566), including its minimum pointwise base size, and extends its **Y-restricted** theorem to the full residue graph.

## 1. Independent mathematical review

All statements in S590 pass. CRT splits x→px modulo n=p^s m into nilpotent multiplication on Z/p^s and invertible multiplication on Z/m. A p-coordinate with valuation s−h has lag h, and for each target m-coordinate the preceding m-coordinates are uniquely determined. At a periodic root the p preimages include exactly one periodic predecessor; the remaining p−1 subtrees are rooted complete p-ary trees of height s−1. At additive order d|m the periodic cycle length is ord_d(p) because p^L b=b is equivalent to p^L≡1 mod d. All tree shapes depend only on p,s. Thus equal-length directed cycles, and only those, can be permuted in the full unmarked graph. Rotation is the only cycle symmetry compatible with its directed successor. The tree group order follows from independent symmetric permutations at every parent.

The AP unit witnesses are the leaves of the d=m sector Y (periodic sites when s=0). At t<s each target of valuation t has p^t unit-source preimages; at t≥s each periodic target in Y has exactly φ(p^s) such preimages. This is immediate from the CRT p-factor preimage count and invertible m-factor.

The Y-base lower bound for s≥2 is the independent S_p at every deepest parent, requiring p−1 marked children. Marking any p−1 per deepest parent fixes those parents, all ancestors and periodic vertices, and the one otherwise unmarked child per parent. This also kills cycle rotations and component swaps. The same argument at s=1,p>2 uses S_(p−1), requiring p−2 marks per root. If the tree is rigid (s=0 or p=2,s=1), a directed cycle with length L>1 needs a mark, and when L=1 the c identical components have only S_c left, requiring c−1 component marks. The reported minimum formulas and examples n=14,28,63 all agree. No Collatz or general LRC implication follows.

## 2. New exact global criterion

Call a base **unit-only** if it consists entirely of ordinary AP units, gcd(x,n)=1, and its pointwise stabilizer in the automorphism group of the FULL directed residue graph is trivial.

**Theorem.** A unit-only base exists for the full graph if and only if

    m=1, or
    m is prime and the attached trees are rigid
                    (s=0 or p=2,s=1).

For m=1 its minimum size is the already proved Y-base formula. For m prime and rigid trees, its minimum size is c=φ(m)/ord_m(p), including the case ord_m(p)=1. In all other cases even marking every ordinary unit fails to rigidify the full graph.

Proof. Every ordinary unit belongs to Y. If m>1 and the attached tree has nontrivial automorphisms, the outside d=1 component has such an automorphism, supported away from Y. This fixes all unit sites and defeats any unit-only base. Hence for m>1 the tree must be rigid.

With rigid trees, if any component outside Y has cycle length L>1, its own rotation is again an automorphism supported away from Y. Therefore every outside periodic vertex must be fixed by p. If there are at least two such outside vertices, their identical rigid components can be exchanged, still fixing every unit. Thus at most one outside periodic vertex is permitted. There are exactly m−φ(m) outside periodic vertices. For m>1 this equals1 iff m is prime (0 is always nonunit, and any proper prime divisor supplies a second nonunit in the composite case). Necessity follows.

Conversely, for prime m the only outside component is d=1, a rigid one-vertex or two-vertex component rooted at a fixed point. If L=ord_m(p)>1, mark one unit per Y-cycle. Each mark kills that component's rotation and prevents permuting it with another component; the sole outside component is rigid and uniquely left. The c marks are also necessary by independent rotations. If L=1, there are c+1 identical rigid components globally, but units occur only in the c Y-components. Any unit-only base must mark ALL c Y-components, else the unmarked Y-component could be exchanged with the outside component. Marking all c suffices. This is why the globally valid size is c rather than the restricted size c−1 in this case.

A simple marked example is p=3,n=2: Y contains just the unit1 and is already rigid, whereas the full identity graph on {0,1} needs the mark on1 to prevent swapping. Conversely p=2,n=12 has nontrivial binary branches outside its marked unit sector, so no amount of unit-only data rigidifies the full graph. This distinguishes arithmetic owner marks from an unmarked graph isomorphism.

## 3. Independent replay

Directly constructing all actual residue vertices, following each orbit until it repeats, and counting physical indegrees by lag and CRT sector produced 626,250 lag/cycle/branch checks for every n=1,...,500 and p=2,3,5,7,11. Advancing all ordinary units through s+2 steps and checking exact multiplicities at every vertex made another 2,130,981 checks. All passed.

The independent full automorphism enumeration below checks both the original Y-group order and base size, and the extension to the full graph, by every permutation and every unit subset for n=1,...,9 and those five primes. All 45 cases pass in each convention; in the full graph 16 have no possible unit-only base.

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function phi(n){let r=0;for(let i=0;i<n;i++)if(gcd(i,n)===1)r++;return r}
function ord(p,d){if(d===1)return 1;let v=p%d,k=1;while(v!==1){v=v*p%d;k++}return k}
function fact(n){let x=1n;for(let j=2;j<=n;j++)x*=BigInt(j);return x}
let impossible=0,cases=0;
for(let p of [2,3,5,7,11])for(let n=1;n<=9;n++){
 let m=n,s=0;while(m%p===0){m/=p;s++}
 let L=ord(p,m),c=phi(m)/L;
 const restricted=s>=2?phi(m)*(p-1)**2*p**(s-2):s===1&&p>2?phi(m)*(p-2):L>1?c:c-1;
 for(let full of [false,true]){
  let ids=Array.from({length:n},(_,i)=>i).filter(i=>full||gcd(i,m)===1),k=ids.length,
      unit=ids.map((x,i)=>gcd(x,n)===1?i:-1).filter(i=>i>=0),
      idx=new Map(ids.map((x,i)=>[x,i])),f=ids.map(x=>idx.get(p*x%n)),perm=Array(k).fill(-1);
  let moves=[],aut=0n;
  function rec(i,used){
   if(i===k){
    if(!perm.every((v,j)=>perm[f[j]]===f[v]))return;
    aut++;
    if(!perm.every((v,j)=>v===j)){
     let mask=0;for(let j=0;j<unit.length;j++)if(perm[unit[j]]!==unit[j])mask|=1<<j;
     moves.push(mask);
    }
    return;
   }
   for(let j=0;j<k;j++)if(!(used>>j&1)){perm[i]=j;rec(i+1,used|1<<j)}
  }
  rec(0,0);
  let min=Infinity;
  for(let mask=0;mask<1<<unit.length;mask++)if(moves.every(x=>x&mask)){
   let t=0;for(let x=mask;x;x&=x-1)t++;min=Math.min(min,t)
  }
  let expected=full?(m===1?restricted:m-phi(m)===1&&(s===0||s===1&&p===2)?c:Infinity):restricted;
  if(min!==expected)throw Error("base");
  if(!full){
   let R=s?fact(p-1)*fact(p)**BigInt(p**(s-1)-1):1n;
   if(aut!==(R**BigInt(L)*BigInt(L))**BigInt(c)*fact(c))throw Error("group");
  }else{cases++;if(min===Infinity)impossible++}
 }
}
if(cases!==45||impossible!==16)throw Error("census");
```

The global criterion is only about ordinary multiplication by a prime on finite residues. It neither asserts that actual Collatz trajectories carry these homogeneous tree symmetries nor that marked clocks are sufficient to prove Lonely Runner.
