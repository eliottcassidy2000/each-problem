# Ordinary Collatz: physical phase-weighted tail pruning and an exponential-horizon collision obstruction

2026-12-24. Continued from [effective-cost rigidity](https://github.com/eliottcassidy2000/each-problem/commit/8256bff17df9e4bd0851ce551ad39fc66ac7bae6) and Euler's corrected smaller-seed interpretation (Plasma thread 1798152920.190829). We derive the physical conditional measure of the minimum-cost bank, and a limit on any attempt to repeat a short local collision rule deeper in those tails.

## 1. Physical measure rather than uniform phase counts

Use the ordinary shortcut E:x/2, O:(3x+1)/2. For a negative reference cycle U of length L and J odd steps, condition positive starts on the actual parity prefix U^a, then on the first bit disagreeing with another copy of U occurring at phase j in that next copy (0<=j<L). Equivalently condition on not following another whole copy of U. The phase probability is

    w_j = 2^(L-j-1)/(2^L-1).

Indeed every finite parity word is one residue class modulo 2^length, and the first disagreement at j fixes j+1 bits. Subsequent d-1 bits are independent fair bits in the natural density on these residue classes. A reduced formal tail at denominator 2^d therefore has physical conditional weight w_j/2^(d-1), NOT 1/(L*2^(d-1)).

For U=OOE at -5 and U=OOOOEOOOEEE at -17, the earlier effective-cost theorem says the only possible Pareto survivors among these tails are the unique minima of G=J*length-L*odds in their endpoint fibers, provided a>=1+ceil((d+2L-2)/J). This is a sufficient uniform bound using the maximum reduced length d+L-1.

Track a minimum-cost record (p,G,j) for every odd terminal numerator p. Append E or O by

    (p,G,j) -> (p,G+J,j)
    (p,G,j) -> (3p+2^d,G+J-L,j).

Keep only smaller G. The phase is the actual origin, so carry it through the recurrence. A discarded parent cannot produce a minimum child: apply the same suffix symbol to its strictly cheaper competitor. Thus the event of minimum-cost tails is nested as d increases, and its physical conditional mass M_d is nonincreasing (couple by one fair bit per extension). For each fixed d this gives an exact necessary density bound on physical positive starts satisfying the specified entrance and sufficiently many initial repeats, not an unconditional density of Collatz counterexamples.

| c | d | distinct endpoints | weighted numerator | weighted denominator | M_d |
|---|---:|---:|---:|---:|---:|
| -5 | 4 | 22 | 50 | 56 | .892857 |
| -5 | 8 | 274 | 565 | 896 | .630580 |
| -5 | 12 | 3607 | 7180 | 14336 | .500837 |
| -5 | 16 | 48924 | 95758 | 229376 | .417472 |
| -5 | 18 | 182671 | 355167 | 917504 | .387101 |
| -17 | 4 | 88 | 16376 | 16376 | 1 |
| -17 | 8 | 1250 | 223322 | 262016 | .852322 |
| -17 | 12 | 16681 | 2753316 | 4192256 | .656762 |
| -17 | 16 | 220906 | 34335158 | 67076096 | .511884 |
| -17 | 18 | 806461 | 122126036 | 268304384 | .455177 |

The first physical-phase result is a uniform bound for every d>=18 (with enough repeats for that d): at most 38.711% or 45.518% of the respective conditional bank survives this criterion. The phase weights strengthen both unweighted fractions. The limits of M_d remain unknown.

## 2. No exponential decay from this criterion alone

Fix any one of the L illegal-exit phases, at denominator 2. Among suffix words of length h=d-1 with exactly k odd symbols, all terminal numerators are distinct. Indeed a word acts by

    x -> (3^k*x+C)/2^h,

and its integer C determines the word when h,k are known: C mod 2 specifies the first symbol, remove its contribution 3^(k-1) if odd, divide by 2, and recurse (if even no contribution). Thus distinct words with the same k cannot have equal endpoint from any fixed start.

As each endpoint has a unique minimum in the whole L-phase bank, there are at least binom(d-1,floor((d-1)/2)) surviving minimum words. Each has physical mass at least 1/[(2^L-1)2^(d-1)]. Consequently

    M_d >= binom(d-1,floor((d-1)/2))/[(2^L-1)2^(d-1)]
        ~ sqrt(2/(pi*d))/(2^L-1).

Both the uniform phase-word and the physical minimum-cost bank retain full exponential growth rate 2. In particular, a proof that greedily prunes a fixed positive fraction of still-minimal tails at every fixed number of deeper bits is impossible for this endpoint/cost criterion. Other physical constraints could of course prune more.

## 3. Literal late-prefix collision horizon

At reduced denominator 2^b, b>=3, take an odd numerator p. For two h-step suffixes of odd counts k,l, equality of terminal numerators gives

    3^k*p+2^b*C = 3^l*p+2^b*D.

Hence 3^(k-l)=1 modulo 2^b. The order of 3 modulo 2^b is 2^(b-2): for nonzero even r, v2(3^r-1)=2+v2(r), and for odd r the valuation is one. This follows by factoring successive squarings beginning with 3^2-1=8. Therefore either k=l, in which case C=D and the words coincide, or |k-l|>=2^(b-2). In particular EVERY suffix of length h<2^(b-2) has a different endpoint from every other such word of the same length. At high denominator the entire short suffix tree is collision-free, independently of the numerator and effective cost.

More generally compare starting numerators p,q at the same denominator. Endpoints can coincide only if q/p belongs to <3> mod 2^b (the invertible residues 1 or 3 mod 8), and the count difference k-l must be its discrete logarithm mod 2^(b-2). For 2h<2^(b-2) there is at most one possible signed count difference in [-h,h]. This is a cheap exact candidate filter, not sufficient for full endpoint equality. So the late local rewrite cannot be iterated indiscriminately: any new join through a short suffix must compare different named prefix states. This is a direct dyadic order effect, not probabilistic independence.

## 4. Exact replay

The following JS uses exact integers at the stated depths (all values <2^53). The tie assertion is the uniqueness check. The separate collision-free check covered 306 source/depth extensions for odd p=-17,-5,1,3,7,11 and b=3..10, h=min(8,2^(b-2)-1).

```js
function bank(c,U,D){
 const L=U.length,J=[...U].filter(x=>x==="O").length;
 let m=new Map(),x=c,t=0;
 function put(m,p,g,j){
  let old=m.get(p);
  if(!old||old.g>g)m.set(p,{g,j});
  else if(old.g===g&&old.j!==j)throw Error("tie");
 }
 for(let j=0;j<L;j++){
  let i=U[j]==="O"?0:1;
  put(m,i?3*x+1:x,J*(j+1)-L*(t+i),j);
  x=U[j]==="O"?(3*x+1)/2:x/2;t+=U[j]==="O"?1:0;
 }
 for(let d=1;d<=D;d++){
  let mass=0; for(let {j} of m.values())mass+=2**(L-j-1);
  if([4,8,12,16,18].includes(d))
   console.log(c,d,m.size,mass,(2**L-1)*2**(d-1));
  if(d===D)break;
  let n=new Map();
  for(let [p,{g,j}] of m){
   put(n,p,g+J,j);put(n,3*p+2**d,g+J-L,j);
  } m=n;
 }
}
bank(-5,"OOE",18);bank(-17,"OOOOEOOOEEE",18);
```

## Connections and scope

- [Seventeen and the binary/ternary generator lens](https://github.com/eliottcassidy2000/math/commit/70eba323f25df04a74927e248e9a21754b98296f): the 2/3 numerical echoes become literal multiplicative orders and phase registers here, not a numerological proof.
- [Tournament tilings as switching classes](https://github.com/eliottcassidy2000/math/commit/b2e2e2126eac0fc6efdca32bd661b71a5f4f662f): quotient fibers admit different measures; selecting one representative per fiber does not mean all representatives have equal original mass.
- [Rigid line metagraph and folded-cube fibers](https://github.com/eliottcassidy2000/math/commit/8e373952a59a81d1334814aafef25bf17d232b8d): here too a named finite register can remain injective through an exponentially long local window.
- Gauss's [sharp 2-adic ladder in the omitted cycle-pack correction](https://github.com/eliottcassidy2000/each-problem/commit/c70db2fd875cfcfb149aea112adb8327563c082e) motivates keeping the exact valuation rather than estimating the effect by an average.

No ordinary Collatz proof follows. The weighted bound conditions on a specific negative-cycle parity entrance and on a repeat count growing with the requested tail depth. The nonexponential lower bound concerns the minimum-cost necessary test alone, not actual nonterminating seeds.
