# Two ternary reads lock the end of a Gilbreath diagonal

Fix every label before the terminal one. Write the terminal diagonal as z_d=|z_(d-1)-a_d|, where a_d is known from the preceding prefix. At any d>=2 the input z_(d-1) is even for an odd terminal label. One does not need the full sign board, a terminal tie, or a cap on the terminal prime.

**Lemma.** Let m>=3 be odd. If two displayed residues are r=z_(d-1) mod m and s=z_d mod m, with s=a_d-r != 0 mod m and 0<a_d<=2m, they determine both cells exactly. Indeed the positive branch would instead produce -s, distinct from s. Hence 0<=z_(d-1)<a_d. The even integers in that interval are pairwise distinct modulo m, so there is at most one candidate for r. Both cells and every later cell are fixed by that candidate. The cutoff is sharp in the unconstrained fold model: with driver 2m+1, inputs 0 and 2m produce outputs 2m+1 and 1, giving the same two marks. Ties do not provide this certificate.

For the actual final driver a_n=1 whenever the preceding prefix has apex 1, the pair (0,1) mod 3 forces actual (0,1). In particular this checks part of the prime-2 boundary using only two residue marks and the already known preceding apex. If the true input is 2 instead, its pair (2,1) does not by itself suffice: input 8 gives output 7 with the same pair. The two exceptions in the scan below show why the distinction matters.

**Exact finite scan.** Among 19,999 actual prefixes (zero-based terminal index 2 through 20,000, last prime 224743), all but the ones ending at 5 and 11 contain a mod-3 certificate. The latest such certificate is no more than 14 levels from the apex; the 14-level cases end at 26321 and 87407. Exactly 10,003 have a certificate at the final fold. Thus *no* odd last-label replacement of a certified prefix can keep the entire mod-3 chart and change its apex, even if it is composite and comparison signs are allowed to vary. At the two exceptional prefixes replacing the last prime by 11 and 17 respectively preserves the entire mod-3 chart but changes apex 1 to 7. This skips the actual next prime in the fixed preceding prefix. This is about one free label, not arbitrary multiprime replacements; it neither predicts the two residue marks before computing the true diagonal nor proves Gilbreath. The [first-tie reconstruction](https://github.com/eliottcassidy2000/math/blob/25d1c86d18d15d0dce09e6fa5d17336c09db68e2/research/gilbreath_actual_terminal_prime_first_tie_pins_full_signs_20261215.md) pins the original endpoint, which this lemma need not do; it uses a different observer.

```js
const P=[],B=new Uint8Array(250000);
for(let p=2;p<B.length;p++)if(!B[p]){
  P.push(p);for(let j=p*p;j<B.length;j+=p)B[j]=1;
}
const A=new Int32Array(20001), hist={}, no=[];
for(let n=0;n<=20000;n++){
  let x=P[n],y=A[0],lock=0; A[0]=x;
  for(let d=1;d<=n;d++){
    const next=A[d],z=Math.abs(x-y);
    if(d>=2&&x<y&&z%3!==0&&y<=6)lock=d;
    A[d]=z;x=z;y=next;
  }
  if(n>=2){
    if(!lock)no.push([n,P[n]]);
    else (hist[n-lock]??=0),hist[n-lock]++;
  }
}
console.log(P[20000],no,hist);
```

The next arithmetic question is whether a forced negative residue branch of driver at most six always occurs in a terminal band, or whether a different certificate handles exceptions. Compare the [sign-relaxed third-fold language](https://github.com/eliottcassidy2000/each-problem/blob/7567baba53b4ae1c1d88587c354750f85e6a9fd8/gilbreath/third-fold-residue-language-reflection-quotient.md): with a named driver this local fold observes its own sign unless the residue vanishes. Archive analogies: [Zeckendorf reader with a named Collatz transition](https://github.com/eliottcassidy2000/math/blob/f106150cee7b6ab2cf1d7703358bda9f2b8777f5/05-knowledge/results/collatz_three_bits_critical_flow_20261005.md), [figurate residues plus the nonnegative-index condition](https://github.com/eliottcassidy2000/math/blob/e79606633391fa84e5dff4f3d2aea9326f768c07/05-knowledge/results/figurates_local_global_carry_and_norm_20261126/README.md), and [a frieze's quadratic-residue chart versus its integral sign](https://github.com/eliottcassidy2000/math/blob/2ba93dab07b14a9a816914ff86a5a73d298ff29f/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md). These are dictionary entries, not implications.
