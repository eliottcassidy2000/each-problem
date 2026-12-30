# Selected prime-power port deletion: exact mixed 2/3 persistence clocks

S378 [natural operation shadows](https://github.com/eliottcassidy2000/math/commit/dedf5f0fb9d02b49d8424b8325d9fcd30b696dbd) distinguishes the complete addition order from the sparse multiplication order. Later [multiplicand research, Sections 2–9](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/session259_arithmetic_graph_growth_20261111/multiplicand/RESEARCH.md) already proved the full weak and strict-square reachability persistence barcodes. Here we extend their selected-cone argument to arbitrary successive prime-power ports. This is a deliberately different partial order, not the raw strict multiplication graph.

## Definition and theorem

For each prime p choose an arbitrary subset E_p of exponents >=2 (possibly infinite). In the divisibility order on {2,...,N}, make every selected p^e, e in E_p, minimal: erase every strict incoming relation to that vertex, and retain every other relation. This is a partial order: a transitive chain cannot end at a selected vertex, and otherwise its transitive endpoint relation remains allowed. Write Y_N for its order complex.

Ordinary weak divisibility X_N has reduced integral intervals [m,2m) of degree omega(m)-1 indexed by odd squarefree m>1. These all persist in Y_N, without change. For every selected a=p^e add the following independent intervals.

Let r be the least positive integer such that e+r is NOT in E_p, or infinity if there is none. Form the atom set

    B_a = {all primes other than p} union {p^r if r is finite}.

Let q be its least atom. Then add:

* [a,qa), degree 0;
* [am,qam), degree |S| for every nonempty finite subset S of B_a excluding q, with m=product(S).

The intervals are indexed with multiplicity, and the direct-sum formula holds integrally and under every cutoff inclusion. The least atom q equals 2 except when p=2 and the next exponent e+1 is also selected; in that case q=3. Thus successive deleted powers create actual log(3) persistence intervals, not just a rescaling of the former log(2) barcode.

## Proof

Delete all selected vertices from X_N and Y_N, obtaining the same order complex Z_N. Replacing each selected p^e by p and fixing all other elements defines order-preserving retractions onto Z_N in both orders. For X_N the map is pointwise <=identity, hence is a natural homotopy equivalence. For Y_N it is a natural retraction but need not be a homotopy equivalence.

All selected vertices are pairwise incomparable in Y_N. Each is a minimal cone apex, and its upper link lies entirely in Z_N. Quotienting the chain complex by Z_N splits as the direct sum of the cone-relative-base complexes; hence each link contributes its augmented reduced homology shifted up one degree. The natural retraction splits the relative long exact sequence into short exact sequences, because H(Z_N)->H(Y_N) is injective in every degree. The kernel of the retraction maps isomorphically to relative homology, yielding an integral natural splitting.

For a selected a=p^e, divide the upper link labels by a. It is the ordinary divisibility poset on 2<=k<=floor(N/a) EXCEPT that pure powers p^j with e+j in E_p are missing. No selected power of another prime is a multiple of a. Every remaining k has a nonempty set of B_a atoms dividing it: if it is a pure p-power its exponent is at least r, and otherwise it has a different prime divisor. The atoms are pairwise coprime. Map k to the product of all these atoms dividing k. This product divides k and remains in the poset, since the only possible pure p-power image is p^r, which is not missing. The map is an order-preserving idempotent and is pointwise <=identity. Its image is precisely the nonempty atom products bounded by floor(N/a). It yields a natural filtered homotopy equivalence with the weighted atom simplicial complex via barycentric subdivision.

As in the archive's weak rule, take the star of least atom q. Once present it is contractible. A face outside it has no q and product m in (floor(N/a)/q,floor(N/a)]. Every proper face divides m by an atom >q, so belongs to the star. Relative boundary is therefore zero; nested inclusions carry a face until q*m comes into range. This gives reduced intervals [m,qm) in degree |S|-1 in the link clock. For initial empty link the augmented degree -1 group is alive from link cutoff 1 until q. Scaling by a and shifting homological degree one proves the stated formulas, naturally over Z.

## Concrete 2→3 clock change

Choose 4,8,9,27,25 as selected ports. At apex 4, r=2, so B_4 has atom 4 instead of 2, and least atom 3. The extra isolated class is [4,12) (not [4,8)); the atom-4 singleton face gives degree-one [16,48). At apex 8 no next power of 2 is selected, so [8,16) has the old doubling lifetime. The two orders coexist. This is the same marked-split philosophy as the ternary CRT shell: presence of a successor port changes the *whole* lifetime clock, not an averaged count.

Direct GF(2) chain enumeration/reduction for every N=2,...,70 agrees with the formula in all 345 degree/cutoff checks, including reduced Betti numbers (3,2,0) at N=16 for the above selected set.

## Replay
```javascript
let S=new Set([4,8,9,27,25]);
function prime(n){for(let i=2;i*i<=n;i++)if(n%i===0)return false;return n>1}
function factorPower(n){for(let p=2;p<=n;p++)if(prime(p)&&n%p===0){let q=n,e=0;while(q%p===0){q/=p;e++}if(q===1)return [p,e];return null}return null}
function chains(N){
  let C=[[]];for(let a=2;a<=N;a++)C[0].push([a]);
  for(let j=0;C[j].length;j++){let next=[];for(let c of C[j]){let a=c.at(-1);
    for(let b=2*a;b<=N;b+=a)if(!S.has(b))next.push([...c,b])}
    if(next.length)C.push(next);else break}return C
}
function betti(N){
  let C=chains(N),rank=[0];
  for(let j=1;j<C.length;j++){let I=new Map(C[j-1].map((c,i)=>[c.join(","),i])),P=new Map();
    for(let c of C[j]){let v=0n;for(let i=0;i<c.length;i++)v^=1n<<BigInt(I.get(c.filter((_,h)=>i!==h).join(",")));
      while(v){let x=v.toString(2).length-1;if(P.has(x))v^=P.get(x);else{P.set(x,v);break}}}rank[j]=P.size}
  return C.map((a,j)=>a.length-(rank[j]||0)-(rank[j+1]||0)-(j===0?1:0))
}
function pred(N){let b=[0,0,0,0,0];
  function add(base,atoms,q,shift){if(shift===1&&base<=N&&N<base*q)b[0]++;
    let A=atoms.filter(x=>x!==q);
    function rec(i,m,d){if(d&&base*m<=N&&base*m*q>N)b[d-1+shift]++;
      for(let j=i;j<A.length&&base*m*A[j]<=N;j++)rec(j+1,m*A[j],d+1)}rec(0,1,0)}
  let primes=Array.from({length:N-1},(_,i)=>i+2).filter(prime);
  add(1,primes,2,0);
  for(let a of S)if(a<=N){let [p,e]=factorPower(a);let r=1;while(S.has(p**(e+r)))r++;
    let atoms=[...primes.filter(x=>x!==p),p**r].sort((a,b)=>a-b);
    add(a,atoms,atoms[0],1)}return b
}
let checks=0;for(let n=2;n<=70;n++){let a=betti(n),b=pred(n);for(let j=0;j<Math.max(a.length,b.length);j++){if((a[j]||0)!==(b[j]||0))throw Error(n);checks++}}
console.log({checks,example:betti(16)})
```

Scope: this proves persistence for arbitrary selected minimal prime-power ports, including diagonal-selected squares as a special case. It does not establish the order topology of the raw incomplete operation graph, a universal divisor-sieve estimate, or any Lonely Runner conjecture.
