# Plasma automatic comparisons: state-budget bound for an explicit two-cycle

25 Dec 2026. Source [automatic_relations.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p06_certificates/automatic_relations.tex), actual L1–800, especially factors/aligned blocks, common padding column, increasing run, prescribed first visits, common-block merger and invariant sets. This sharpens the source's synchronous no-well-founded-overrelation theorem with an explicit bound in the number of deterministic states. It relies on the source's first-visit lemma (proved there by the finite affine merger and CRT/logarithmic rotation construction); it does not prove Collatz.

Let T be the shortcut map and R a synchronous base-b relation containing every positive halted pair (x,T^k x), with x>1 and every departure before the visit above 1. Let N be the state count of a complete deterministic automaton reading the two canonical numerals LSD-first, padding the shorter with zero or a designated padding symbol. The automaton need not be transitive.

**Theorem.** There exist a terminating-in-parity-change (not necessarily terminating at 1) odd ascent u→…→v with exactly k odd departures, v even, such that R(u,v) and R(v,u) both hold. We can find it with
    D=N(N−1)/2,
    1≤w<b^(D+1),
    k=min{j≥1:(3/2)^j>w},
    Q=b^m the least power ≥16·6^k,
    Q/b≤u<Q,  wQ≤v<(w+1)Q.
In particular both base-b numeral lengths are O(N²), and their binary lengths are O(N² log b), with absolute implied constants. The bound controls the size of a false ordering cycle under edge-closure containment, not a positive integer Collatz cycle. Source edge containment plus transitivity suffices for the halted-pair premise.

## 1. A common good padded suffix, with a triangular state bound

For y prime to three, rejected sources in its column form a thin regular set by the source's first-visit-in-nonthin-automatic-set lemma. As in the source, process the first ℓ_b(y) paired columns with any possible low source digits. Collect the resulting states Q0. For each q∈Q0 the rejected residual language on the source tape (read against target padding, ending in a nonzero digit) is thin: it is the arithmetic pullback of one rejected column by a fixed affine map. Different y can give the same state, so this is a bank of ≤N named states.

On the target-padded transition graph, call a state live if it admits some nonempty continuation ending in a nonzero digit with rejecting final state. Dead states stay dead upon every digit. Every state reachable from Q0 has thin rejected residual language, since fixing a further low-digit prefix is another such affine pullback. From every reachable live state there is a path to a dead state: otherwise all b^j words of length j can be extended to canonical rejecting words with ≤N+1 additional digits (take shortest such continuation in the finite graph, including a terminal nonzero transition). This would give ≫b^j distinct rejected words of length between j+1 and j+N+1, contradicting thinness.

Start with the live portion S of Q0. If |S|=r, choose the shortest word taking *any* member of S to the dead set. Its path has length ≤N−r: intermediate states are distinct and not in S, by minimality. Apply that same word to every state in S, removing dead states and merging duplicate survivors. The number of survivors falls by at least one. Some dead state exists, so r≤N−1. The total length of the concatenated killing word is at most
    Σ_{r=1}^{N−1}(N−r)=N(N−1)/2.
Append a digit 1 at the high end. This is a canonical positive integer w<b^(D+1). It works for *every* q from the bank and in fact so does every extension ending in a nonzero digit. Therefore
    R(b^ℓ w+r,y) for every y prime to 3, ℓ=ℓ_b(y), 0≤r<b^ℓ.
This is constructive provided the automaton and its padding convention are given. Q0 is obtainable by finite-state reachability intersected with the regular condition y prime to 3 and its last digit nonzero.

## 2. A bounded physical ascent

Set β=(3/2)^k, so w<β≤3w/2. Let
    I=(w/β, min(1,(w+1)/β)).
Its lower endpoint is ≥2/3>1/b. Since β−w≥2^(−k), I has length at least 3^(−k). Take the closed middle third after multiplying by Q. Its length is ≥Q/(3·3^k)>2^(k+2). The integers in the residue class u=2^k−1 mod 2^(k+1), after excluding multiples of three, have consecutive gaps at most 2^(k+2). Choose one in that middle third. It is >1, has base-b length m, and 3∤u.

Its first k shortcut departures are odd and strictly increasing, because u+1=2^k h for odd h; its even endpoint is v=3^k h−1=β(u+1)−1. The margin to the upper endpoint of I is at least Q/(3·3^k)>1, so the additive term β−1 cannot spoil floor(v/Q)=w. By halted-pair containment R(u,v) holds, and by the common good padded suffix R(v,u) holds. This creates an infinite comparison chain alternating distinct sites; it does not create an actual orbit cycle. Since k≤1+(D+1)log(b)/log(3/2) and m≤1+log_b(16·6^k), the base-b length bound follows by cancellation of log b between the two inequalities; v has at most m+D+1 digits.

## 3. Exact checks

The shortest all-live-state-to-sink word in a complete binary table on n states with 0 absorbing (all other states can reach 0) has maximum lengths 1,3,6,9 for n=2,3,4,5. The triangular general bound is not asserted sharp; the census enumerates 394,806 transition tables in total, of which 254,273 admit a sink word. This independently exercises the resource accounting.

```js
let report=[];
for(let n=2;n<=5;n++){
 let total=n**(2*(n-1)),valid=0,max=0;
 for(let z=0;z<total;z++){
  let t=z,A=[[0,0]];
  for(let i=1;i<n;i++){let a=t%n;t=Math.floor(t/n);let b=t%n;t=Math.floor(t/n);A.push([a,b])}
  let full=(1<<(n-1))-1,q=[full],dist=new Int8Array(full+1).fill(-1);dist[full]=0;
  for(let j=0;j<q.length&&dist[0]<0;j++)for(let d=0;d<2;d++){
    let mask=0;for(let i=1;i<n;i++)if(q[j]>>(i-1)&1){let u=A[i][d];if(u)mask|=1<<(u-1)}
    if(dist[mask]<0){dist[mask]=dist[q[j]]+1;q.push(mask)}
  }
  if(dist[0]<0)continue;valid++;max=Math.max(max,dist[0]);
  if(dist[0]>n*(n-1)/2)throw Error("triangular bound");
 }
 report.push([n,total,valid,max]);
}
if(report.map(x=>x[3]).join()!=="1,3,6,9")throw Error("sink census");
let checks=0;
for(let b=2n;b<=16n;b++)for(let w=1n;w<=400n;w++){
 let a=1n,d=1n,k=0;while(a<=w*d){a*=3n;d*=2n;k++}
 let Q=1n;while(Q<16n*6n**BigInt(k))Q*=b;
 let L=w*d,U=(w+1n)*d;if(U>a)U=a;
 let lo=(Q*(2n*L+U)+3n*a-1n)/(3n*a),hi=Q*(L+2n*U)/(3n*a);
 let mod=2n*d,start=d-1n;
 let u=lo+(start-lo%mod+mod)%mod;if(u%3n===0n)u+=mod;
 if(u>hi)throw Error("interval");
 let v=a*(u+1n)/d-1n,z=u;
 if(v/Q!==w||u<Q/b||u>=Q||u%3n===0n||v%2n!==0n)throw Error("witness");
 for(let j=0;j<k;j++){if(z%2n!==1n)throw Error("parity");z=(3n*z+1n)/2n}
 if(z!==v)throw Error("orbit");checks++;
}
if(checks!==6000)throw Error("witness census");
```

Three archive ideas: [universal cap-two synchronizing word](https://github.com/eliottcassidy2000/math/commit/44aed1729eb0c1af259b62a4f60572cd664ac171), [quadratic synchronizers and the eight-gap prime word](https://github.com/eliottcassidy2000/math/commit/c4c3db07dc2c6697385d359f6090c8f5b1e839d4), and [finite-state reset barriers](https://github.com/eliottcassidy2000/math/commit/885d370fb328359cca48387722f874f5e39af248) distinguish a true collapse from a projected one. Lagrange's restricted two-seam cardinality obstruction is parallel: the fixed finite register must lose some information, but not all targeted readings are equally hard. Here the rejected-column bank can be killed rather than merely diluted. The result does not give an explicit first-visit bound for a prescribed y (including y=1) along the constructed ascent, nor a finite certificate that an automaton failing halted-pair containment misses a pair below this same height. Those are separate targets.
