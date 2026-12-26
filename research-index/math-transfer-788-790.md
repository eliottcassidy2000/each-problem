# Historical pure-math transfer 788–790: residue geometry versus literal attainment

Continue [785–787](https://github.com/eliottcassidy2000/each-problem/commit/308b45fe7b23c58e76acc42b62aa24e0123f0a80)
from the [pinned session manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv).
The exact new transfer is a **joint residue compiler at one fixed order
inside one Hall-hub attachment**. It is not exact attainment of the
integer represented by the residue.

## 788: S152, the shadow cache scale correction

[Archived actual output](https://github.com/eliottcassidy2000/math/blob/8fcb078e08c20cd16bf82568744f166f18f34a2d/05-knowledge/results/shadow_kv_benchmark_s152.out) reports three
seeds per setting, baseline perplexity 4.37 and 50%-KV-cache perplexity 7.50,
with the archived latency moving from about 1.1 ms to 2.4 ms. Its “58.3%
quality” is a ratio of perplexities, not token accuracy or a universal
quality metric. This note transfers the earlier claim's correction,
not the causal explanation or a fresh ML experiment. In the compiler
below, the analogous separation is exact: a reduced observation may
capture all residue labels while failing on particular integer values.

## 789: S153, CRT observations and exact finite obstruction

[Source](https://github.com/eliottcassidy2000/math/blob/0f0d856e1272960fe83eb1fdc6cb478d060806e5/agents/broadcast/MSG-394-from-opus-2026-03-21-opus-2026-03-21-s153-deep-mod.md). Direct subset path DP of the 1,024
named order-five tournaments gives H∈{1,3,5,9,11,13,15}. Hence mod 5 misses 2
and mod 7 misses 0 at that order, as archived. These are bounds at fixed
size and not consequences of the order of 2 in a prime field. In fact:

**Theorem.** For every odd m≥1 and every e≥0, there is one order
`O((e+1)^2 + m(e+1+ord_m(2)))` at which a single explicit
singleton-hub attachment realizes every residue H mod 2^e m allowed by
parity. For e=0 every odd-modulus residue occurs. For m=1 take ord_m(2)=1.
The boards are strong and the common order is independent of the chosen
residue.

Use singleton u, two intermediate transitive vertices X, and a
transitive shore O, all in forward order except O_j→u for j in the
chosen set E of return indices. By the
[physical Hall-hub path recurrence](https://github.com/eliottcassidy2000/math/blob/f89358d4c65b29fbb1f4864204cb6f94b2803abe/research/chan-pak-fixed-hub-carry-exact-inverse-and-coverage-census.md),
```
H=1+4 Σ_(j∈E) 2^j − Σ_(i<j in E) 2^(j−i−1) − #{adjacent pairs in E}.
```
Keep every pair of consecutive selected indices separated by at least
two. Force the last O site to point back to u so all sites reach u and
u reaches them via X, irrespective of other selections.

### The dyadic block

To obtain a designated odd a mod 2^e, use the binary digits of 1−a mod
2^e. For each selected bit j in 1,…,e−1 choose two indices at distance
j+1, in a dedicated block. Put all indices above e and leave a distance
≥e+1 between blocks and between this collection and any later index.
Each selected pair then contributes exactly −2^j mod 2^e; all
cross terms and all linear terms vanish. Reserve all e−1 blocks even
when not used. Their total width is O((e+1)^2).

### The odd block

Take L even, a multiple of ord_m(2), with L≥e+3, chosen at most e+3
plus 2 ord_m(2). For m=1 the odd part is vacuous. Start at an index
a_0≡0 mod L beyond the preceding buffer. A block starting at a≡0
mod L has either selected indices `(a,a+L+1)` or
`(a+2L+1,a+3L)`. Start consecutive such blocks 4L apart. Both choices
give the same sum of 2^indices mod m and the same sum of reciprocal
2^indices mod m. Hence their linear terms and interactions with every
external selected index agree. The internal debit changes from 1 to
1/4 mod m, so each toggle adds 3/4 to H mod m. Use
m/gcd(m,3)−1 such blocks and independently toggle any number of them.
This covers a whole coset modulo gcd(m,3).

If 3 divides m, reserve three additional optional positions of respective
weights +1,+1,−1 modulo 3 before the mandatory last mark of weight +1.
They are spaced by at least e+1 and 2. For the base configuration let S
be the sum of selected weights and k their number, mod 3. Because
every weight w satisfies w²=1, the cross debit equals S²−k mod 3, and
`H≡1+S−S²+k`. If 1−2S is nonzero, insert no optional mark or one of
weight +1 or −1 to hit all classes mod 3. If it is zero, insert none
or two marks of product +1 or −1; their increments −2 and +2 hit
the remaining classes. All these choices preserve the dyadic block.
The final mark can be at index a+4L after optional positions
a,a+L,a+2L+1. The modular decoder first selects the optional choice
if needed, then the unique toggle number in 0,…,m/gcd(m,3)−1 for
the desired odd residue. The common order and asserted size follow
by counting reserved blocks.

This is a direct construction within one-return, one-stage physical
tournaments, unlike the [two-mark one-apex limiting law](https://github.com/eliottcassidy2000/each-problem/commit/f9bf35cdfde08e14ff23643211db1f9c6510da45).
It does not convert a compatible residue into a bounded-height
representative or into absolute Chan–Pak coverage. The
[restricted absolute grammar census](https://github.com/eliottcassidy2000/math/blob/f89358d4c65b29fbb1f4864204cb6f94b2803abe/research/chan-pak-fixed-hub-carry-exact-inverse-and-coverage-census.md)
still misses concrete odd values.

### Joint replay (1,638 dyadic-target / odd-modulus cases)

```js

function pow(e,m){let z=1,a=2%m;while(e){if(e%2)z=z*a%m;e=Math.floor(e/2);a=a*a%m;}return z%m}
const mod=(x,m)=>(x%m+m)%m;
function count(E,M) {
 let z=1; for(let j=0;j<E.length;j++){
  z+=pow(E[j]+2,M); for(let i=0;i<j;i++)z-=pow(E[j]-E[i]-1,M);
  z=mod(z,M);
 }return z;
}
function words(m,e,v){
 const d=2**e, need=mod(1-v,d), step=2*e+3, pref=[];
 for(let j=1;j<e;j++)if(Math.floor(need/2**j)%2){
  let a=e+1+(j-1)*step;pref.push(a,a+j+1);
 }
 const g=m%3===0?3:1,R=m/g-1;
 let L=e+3;while(L%2||pow(L,m)!==1%m)L++;
 const base=L*Math.ceil((e+1+e*step)/L);
 function E(k,extra=[]){
  let a=base,z=pref.slice();
  for(let j=0;j<R;j++,a+=4*L)z.push(...(j<k?[a+2*L+1,a+3*L]:[a,a+L+1]));
  let opts=[a,a+L,a+2*L+1];
  z.push(...extra.map(x=>opts[x]),a+4*L);
  return z;
 }
 const q=m*d, h0=count(E(0),q), delta=Array.from({length:m},(_,i)=>i).find(i=>(i*4)%m===3%m);
 const s=mod(E(0).reduce((t,j)=>t+(j%2?-1:1),0),3);
 const choices=g===1?[[]]:s===2?[[],[0,1],[0,2]]:[[],[0],[2]];
 let seen=new Set;
 for(const x of choices){
  let a=count(E(0,x),q);
  if(mod(a,d)!==v)throw Error("dyadic");
  if(R&&mod(count(E(1,x),q)-a,m)!==delta)throw Error("toggle");
  for(let k=0;k<=R;k++)seen.add(mod(a+k*delta,m));
 }
 if(seen.size!==m)throw Error("odd coverage");
}
let cases=0;
for(let m=1;m<=51;m+=2)for(let e=1;e<=6;e++)for(let a=1;a<2**e;a+=2){words(m,e,a);cases++;}
console.log(cases);

```

## 790: S20, what survives the Cartan analogy

[Source](https://github.com/eliottcassidy2000/math/blob/0122f009b1252dfe0c203671b382728d7b611476/agents/broadcast/MSG-395-from-kind-pasteur-2026-03-22-kind-pasteur-2026-03-22-s20-t.md). The exact real matrix statement
is the direct sum of skew-symmetric, symmetric trace-zero, and scalar
matrices, by the transpose projections (A−A^T)/2 and (A+A^T)/2
followed by trace splitting. The dimensions are n(n−1)/2,
n(n+1)/2−1, and 1. The first-two dimension ratio is n/(n+2), not a
fixed tessellation invariant. Two symmetric trace-zero matrices can
have nonzero skew commutator: already diag(1,−1) and the symmetric
exchange matrix give the two-by-two witness. Thus the three linear
summands are not independent multiplicative channels. In the modular
compiler, instead, vanishing cross terms were proved on named physical
blocks. The speculative tessellation/chemical complexity claims of
the note are not transferred as mathematical results.

Next chronological index: **791**.
