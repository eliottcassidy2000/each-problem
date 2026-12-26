# Vary the parity horizon and weight literal residues: the cycle ceiling starts at 2^79

2026-12-26. For every hypothetical positive shortcut Collatz cycle with minimum at least 2^79, if t is its period and a its number of odd sites, then t=ceil(a log₂3). This does not rule out these cycles. It improves the seminar's integer shell minimization at 2^86 by retaining the positions of *rare sources* within their dyadic shell. Owner positions are still pooled.

## One inequality, two shell reads

Let N_k count odd cycle sites in [2^k,2^(k+1)) and S_k sum their reciprocals. Try a parity horizon m=k−d with 0≤d≤4 and an integer odd cutoff o≥1. Set B=2^(d+1)3^o+o and J=floor(log₂(B−1)). Use only J<k. Any source with at most o odd steps among its first m steps must hit a value below B. Indeed, if it stays at or above B, its endpoint is less than A exp(o/(3B)) where A=2^(d+1)3^o. Using e^s≤1+2s for 0≤s≤1 gives an upper bound A+2o/3<B. Its first below-B step is a halving, so the first odd site after crossing is also below B. For a fixed threshold and odd owner this incoming even run has a unique first crossing site y.

At most o starts in the shell use a given owner for this choice of d,o. If r starts are charged, follow the earliest to y. Within m steps the path contains all r distinct odd starts, hence y≥2^(k−m)3^r. Since y<B<2^d3^(o+1), we get r≤o. The last strict bound follows from o<2^d3^o. Distances within a cycle are well defined for this proof: a crossing below the starting shell occurs before a full circuit, and all charged starts are among the last m distinct sites before the first crossing (or all distinct predecessor sites if the period is shorter).

Now the rare parity words give exactly R=Σ_(j>o) binom(m−1,j−1) residues among 2^m, since the source starts odd and the shortcut parity vector is a bijection. In the shell each residue is repeated 2^d times. For a residue r, its lift in block i is 2^k+i·2^m+r, not 2^k. Thus the count and reciprocal bounds are, respectively,
```
N_k ≤ 2^d R + o Σ_(j=K)^J N_j,
2^k S_k ≤ R Σ_(i=0)^(2^d−1) 2^d/(2^d+i) + o Σ_(j=K)^J N_j.
```
The second improvement only weights the rare term. The trivial cap N_k≤2^(k−1) also bounds 2^k S_k. Minimize the two inequalities **separately**; they need not choose the same horizon. The lower-shell dependence is monotone, so minimizing the count recurrence first supplies valid upper bounds for every weighted inequality.

## Finite exact bound and independent infinite tail

At K=79 the BigInt replay through 1536 certifies Σ S_k<2.055680 on this finite range. All reciprocal coefficients share an integer denominator (lcm of integers through 31 is more than enough).

For k>1536 use d=0 and o=floor(29k/50). The rare contribution is ≤2^(−k/100): use the binomial entropy bound and H₂(29/50)<.99, certified by 50^100<2^99·29^58·21^42. Grouping in blocks of 100 starting at k=1500 bounds its total by 200·2^(−15)<.006104. For owners, B≤3·2^(.92k) follows from 3^29<2^46. Relative to 1/y_owner, the charge at level k is at most 3k·2^(−.08k). The sum for k≥1537 is <.001, for example by summing the geometric-arithmetic series 75 Σ_(h≥60)(25h+25)4^(−h). Hence S=Σ S_k satisfies (1−.001)S<2.055680+.006104, giving S<2.064. The exact cycle logarithmic defect is positive and at most S/3<.688<ln2. This implies the asserted ceiling.

```js
const run=(K=79,L=1536,D=4)=>{
const gcd=(a,b)=>b?gcd(b,a%b):a;let Q=1n;
for(let i=1n;i<2n**BigInt(D+1);i++)Q=Q*i/gcd(Q,i);
const F=Array.from({length:D+1},(_,d)=>{let n=2n**BigInt(d),f=0n;for(let i=0n;i<n;i++)f+=n*(Q/(n+i));return f});
let P=Array(L+1).fill(0n),ring=new Map([[1,[1n]]]),p3=[1n],total=0n;
for(let k=1;k<=L;k++)p3.push(3n*p3.at(-1));
for(let k=1;k<=L;k++){
 if(k>1){let a=Array(k).fill(1n),p=ring.get(k-1);for(let j=1;j<k-1;j++)a[j]=p[j-1]+p[j];ring.set(k,a)}
 ring.delete(k-D-1);if(k<K)continue;
 let best=1n<<BigInt(k-1),wbest=Q*best;
 for(let d=0;d<=D;d++){
   let m=k-d,p=ring.get(m),s=1n<<BigInt(m-1);
   for(let o=1;o<=m;o++){
    s-=p[o-1];const B=(p3[o]<<BigInt(d+1))+BigInt(o),J=(B-1n).toString(2).length-1;
    if(J>=k)break;
    if(B>=3n*(p3[o]<<BigInt(d)))throw Error("owner");
    const low=BigInt(o)*P[J],a=(s<<BigInt(d))+low,w=s*F[d]+Q*low;
    if(a<best)best=a;if(w<wbest)wbest=w;
   }
 }
 P[k]=P[k-1]+best;total+=wbest<<BigInt(L-k);
}
if(total*1000000n>=2055680n*(Q<<BigInt(L)))throw Error("bound");
if(50n**100n>=2n**99n*29n**58n*21n**42n)throw Error("entropy"); 
if(3n**29n>=2n**46n)throw Error("cut");return "weighted finite sum < 2.055680";
};
console.log(run());
```

Related archived mechanisms: the [Rule 90 finite-seed burst](https://github.com/eliottcassidy2000/math/commit/bfa29efd0a8d5ccf612f62b03609d021133d1b34) preserves the low address when packing high dyadic bands; the [primitive hexagon frieze height census](https://github.com/eliottcassidy2000/math/commit/169bf04c236bbc9ef203acdff19aba50e11039c4) distinguishes an exact height-weighted count from a count of slopes; the [chess knight-backbone registers](https://github.com/eliottcassidy2000/math/commit/5ae612b81a21301a94741a35cb1ee02df0d3dd63) distinguish physical endpoints even when the underlying logical observation is repeated. The analogies motivate keeping literal lift positions. They do not transfer a theorem about cycles. The next scope is the location of the *low owners*, not further refinement of the existing rare benchmark alone.
