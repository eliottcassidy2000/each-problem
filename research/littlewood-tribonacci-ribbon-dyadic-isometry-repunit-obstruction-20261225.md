# Actual tribonacci tournament tower: ten dyadic isometry charts and a base-six repunit exclusion

Archive transfer 545/5413: [Kind-Pasteur S106b](https://github.com/eliottcassidy2000/math/commit/b938cad20f475cc3992903bb49f27e1d1fa82df6). The identities tau³=Phi_3(tau), 7=11_6, 21=33_6 are valid numeric echoes but not a theorem on forbidden counts. There is an actual tournament carrying the tribonacci recurrence: the [width-one ribbon classification](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/session197/ribbon/PROOF.md) proves that reversing exactly adjacent pairs of the transitive order gives R_n with H=h_n, h_0=h_1=h_2=1, h_(n+3)=h_(n+2)+h_(n+1)+h_n. Every nontrivial strongly connected width-one tournament is such an R_n. The other width-one tournaments are ordered joins of these and have product counts. We give the complete dyadic residue law for the *strong* tower, not an unrestricted Chan–Pak obstruction.

## Ten local charts

For each row (b,s,v,c) below, n=b+2^s j, j>=0, has a 2-adically isometric normalized count (h_n-c)/2^v, in the sense that for j!=j'
```
v2(h_(b+2^s j)-h_(b+2^s j')) = v + v2(j-j').
```
The image on every precision is exactly the residue class c mod 2^v; the full 2-adic extension is onto that class.

| b | s | v | c |
|---:|---:|---:|---:|
|0|2|2|1|
|1|3|3|1|
|5|3|3|1|
|6|3|4|1|
|2|4|6|1|
|10|4|6|1|
|3|4|5|3|
|7|4|5|31|
|11|4|5|3|
|15|4|5|31|

These ten arithmetic progressions partition the nonnegative integers. The small orders 0,1,2 may be ignored for positive realized residues, since every chart achieves them again at arbitrarily large positive indices.

Proof. Put M=[[1,1,1],[1,0,0],[0,1,0]], acting on (h_(n+2),h_(n+1),h_n). M^4=[[7,6,4],[4,3,2],[2,2,1]] ≡I mod 2. Repeated squaring gives M^(2^a)-I divisible by 2^(a-1) for a>=2. In particular the whole sequence is periodic mod 512 with a period dividing 1024. Direct modular recurrence on this single complete period verifies, for every branch and for s<=a<=6,
```
h_(n+2^a)-h_n ≡ 2^(v+a-s) mod 2^(v+a-s+1).
```
All these moduli divide 512. The finite test is only a bounded matrix-base calculation, not an extrapolation: at a>=6 write A=M^(2^a)-I, so M^(2^(a+1))-I=2A+A². The square term is divisible by 2^(2a-2), strictly more than 2^(v+a-s+1) because v-s<=2. Hence the first nonzero scalar bit of the doubled step is exactly one higher. This induction proves the displayed increment law for all a>=s. For an arbitrary positive odd multiple of a power-of-two step, telescope the scalar differences; each has the same leading bit, so an odd number of terms retains it. This proves the isometry. An isometric map Z/2^r -> Z/2^r is necessarily bijective, giving the exact image.

Elementary reproducible base calculation (all integer moduli, 3968 congruence checks):
```js
const MOD=512,h=[1,1,1];
for(let n=3;n<1150;n++)h.push((h[n-1]+h[n-2]+h[n-3])%MOD);
const B=[[0,2,2,1],[1,3,3,1],[5,3,3,1],[6,3,4,1],
[2,4,6,1],[10,4,6,1],[3,4,5,3],[7,4,5,31],[11,4,5,3],[15,4,5,31]];
let checks=0;
for(const [b,s,v,c] of B){
  if(h[b]%(2**v)!==c)throw Error("center");
  for(let a=s;a<=6;a++)for(let n=b;n<1024;n+=2**s){
    const d=(h[n+2**a]-h[n]+MOD)%MOD, u=v+a-s;
    if(d%(2**(u+1))!==2**u)throw Error("base");
    checks++;
  }
}
if(checks!==3968)throw Error("checks");
```

## Entire histogram and exact period

For r>=6 the exact scalar period modulo 2^r is 2^r. The increment identity on every branch proves it is a period. Every period must be divisible by four, by h mod4=1,1,1,3 periodically, and on the b=0 chart a difference of indices that is zero modulo 2^r in count must itself be divisible by 2^r. For an odd target y, the exact number of indices modulo this period is
```
1[y≡1 (mod4)] + 2·1[y≡1 (mod8)] + 2·1[y≡1 (mod16)]
+ 8·1[y≡1 (mod64)] + 4·1[y≡3 (mod32)] + 4·1[y≡31 (mod32)].
```
Indeed one branch has 2^(r-s) indices and 2^(r-v) attainable residues, each with multiplicity 2^(v-s). The six summands count overlapping classes with their actual multiplicities. Thus for r>=5 the strong ribbon image is exactly the residues 1 mod4 or 3,31 mod32: 10 of the 16 odd classes mod32 and every one of their lifts. The other six odd classes have no strong span-one witness at *any* order. In contrast the unrestricted span-one class has every odd residue modulo every 2^r: one block suffices for 1 mod4, and multiplication by the block R_3 with H=3 generates the complementary 3 mod4 residues. This is a two-block modular realization, not an equality-height lift to all odd integers.

## Base-six repunit and general-base consequence

Let U_L(b)=1+b+...+b^(L-1). At b=6, length 2 and 3 give 7 and 43, both excluded from the strong ribbon modulo 32; length 4 gives 259 between consecutive h_10=193 and h_11=355. The recurrence is strictly increasing from n=2 onward, so 259 cannot occur. For L>=5 the residue has stabilized to 19 mod32, never in the displayed image. **Every base-six repunit with at least two digits is impossible on a strong width-one ribbon.** This excludes the 7,43,259,1555,... family, not the whole tournament class (43 and 259 are attained in broader constructions).

In general for an even base b≡2 mod4, the stabilized residue modulo 32 of U_L(b) is (1-b)^-1, for L>=5. It belongs to the strong ribbon image iff it is 3 or31 mod32, equivalently b≡22 or2 mod32. This exact test does not assert sufficiency for integer equality. Bases 0 mod4 have stabilized residue 1 mod4, so this particular sieve cannot exclude them. The source's 21 is a different digit multiple of the base-six repunit; this statement does not claim all 33..._6 values have the same obstruction.

The underlying numerical tribonacci base is an algebraic real unit, not a field cardinality; the source's projective-plane-over-tau interpretation is invalid. Also unique integer tribonacci numeration requires the initial basis 1,2,4,7,... (not two copies of 1) and excludes *three* consecutive digit ones, not two.

## Three archive lenses and peer bridge

- [Ternary ribbon metagraph x-bonacci tower](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/ternary_ribbon_metagraph_lines_20261108.md): changing the odd-cycle fugacity changes the recurrence, so the dyadic chart above is specifically the genuine H base 2.
- [Periodic ribbon binary-extension obstruction](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/session197/ribbon-periodic/PROOF.md): the fixed-word growth obstruction addresses height, whereas our ten bijective charts show precisely why modular readiness alone cannot supply height control.
- [Physical repunit pivot schedules](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/repunit_pivot_crossing_64_20261208/README.md): the broader construction has a literal 259 witness, emphasizing why the ribbon exclusion must be scoped.
- Hadamard's current strongification preserves arbitrary odd-pack residues; the present ribbon theorem shows what is lost if one additionally demands backward span one. Shannon's inverse-shadow voltage theorem also has exact named dyadic distance; here the residue collision histogram is resolved by ten physical index charts rather than a digit-pattern guess.

Next: do strong span-two ribbons have a similarly complete dyadic image and fiber compiler, perhaps already all odd residues at every power of two? The width-two finite-output exclusions 7,21,47 do not settle this modular question.
