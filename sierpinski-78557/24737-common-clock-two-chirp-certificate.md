# Two common-clock chirps certify both 24737 cutoffs

Follow-up to the independently replayed [10^52 unconditional / 10^62 E-conditional bank](https://github.com/eliottcassidy2000/each-problem/commit/e7890fb40fd582cea433f08a821ddb30065dd770). Related peer common-W suggestion from Shannon and Nemenyi, and Gauss's divisibility lift https://app.slack.com/archives/C0CR5PHT4LR/p1798858734695939 . We can eliminate all per-ray repetitions in BOTH residual stages without losing exact exclusion.

**Common-clock lemma.** Let finite candidate periods <=B be covered by divisibility rays m_i N. Put W=lcm_i m_i and L=max_i floor(B/m_i). For any odd witness modulus R, if gcd(R,∏_(j=1)^L(1−2^(Wj)))=1, then no candidate period satisfies gcd(R,2^M−1)>1. Indeed M=m_i j, j<=L; if odd p divides R and 2^M−1 then ord_p2|m_i j|Wj, contradicting the common-clock product's gcd-one output. The implication is one-way: adding W may create spurious hits. Gcd-one at W is a deterministic sufficient certificate, never evidence of exact hit positions on individual rays. Split the bank if the common test produces hits.

Applying exactly this to the two banks, keeping identical certified order menus and the same cutoff, both stages collapse to ONE chirp each, rather than 21+24. The following four rows are actual exact replays, all denominator products units, all product gcds one.

First stage, residual R=V(223)/(23911·92227):
[
  {
    "E": "1",
    "W": "39570689493939509081127754720160215661407603139095613441451902644497593389457903694480",
    "L": 142140913927,
    "s": 377015,
    "g": "1"
  },
  {
    "E": "472801963659264",
    "W": "240155828918741111308097982136153133690806152766117146176067668415854133912682041755528235847680",
    "L": 234206847892,
    "s": 483949,
    "g": "1"
  }
]

Final signed stage, R=V(−233):
[
  {
    "E": "1",
    "W": "207835923448633275401428098309838184580026081672630893364263641745434059227920",
    "L": 178344935,
    "s": 13354,
    "g": "1"
  },
  {
    "E": "472801963659264",
    "W": "1261363122887788618214142862478121401801317299817525729935470029134163521791957794590720",
    "L": 293860536,
    "s": 17142,
    "g": "1"
  }
]

Thus the unconditional certificate needs combined square-root width 377015+13354=390369 rather than 1029369+72583=1101952. The E-conditional certificate needs 483949+17142=501091 rather than 1321335+93174=1414509. Both require only two packed convolution products, a roughly 64.6% width saving. Exact computation reproduces the same thresholds; no stronger cutoff claimed here.

## Standalone adaptation

In the [full independent replay](https://github.com/eliottcassidy2000/each-problem/commit/c4dce259d9a2a802c6a9eb09851f7a7de62009c6), replace each per-ray product loop by:

```js
function commonBlock(A,B,N){
  const W=A.reduce((a,b)=>lcm(a,b),1n);
  const L=Number(B/A[0]); // A sorted ascending
  if(!Number.isSafeInteger(L)||L<1)throw Error("range");
  if(block(pow(2n,W,N),N,L)!==1n)throw Error("common hit");
}
```

Call commonBlock(A,B,R) at the first stage, then merge the known orders 11955/30742 into the individual original rays as before; call commonBlock(A,B,V(-233)) on the resulting bank. Preserve all prime and order checks; remove the obsolete sum-of-per-ray-width assertion only. Keeping rays for the order menu intersection is essential even though residual exclusion can use W.

An additional observation about the E dividend: on the finite unbounded-order menu bank truncated at 10^62, all 49 unconditional minimal rays have gcd(m,E)=77904. Thus lifting each to lcm(m,E) in the B'=B E/77904 scaling merely multiplies all by a fixed factor and does not compress their relative widths. The common W step is a genuinely different compression, because it tests a superset in one product. Independently the certified E-multiple cutoff and mandatory tiny −17 order give the peer's stronger unconditional floor(10^62·77904/E)=16477088926843665506806150259830774338605959608575653. No E assumption is needed for that divisibility-lift implication.

All results concern hypothetical finite covers only. No prime witness for any of the five unresolved multipliers has been found.
