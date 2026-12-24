# Hamilton counts through 1023 from 204 SCC atoms

The complete spectrum through 1023 is all positive odd integers except 7 and 21. This uses the [independent global 7/21 exclusion](https://github.com/eliottcassidy2000/each-problem/commit/b958bae1b985bc12a0e086c6488923c892d98373) and the usual oddness theorem. The positive direction is a compact existence certificate, not a tournament census. All 204 marked witness boards in the certificate have at most nine vertices.

## Exact atom reduction

In the multiplicative monoid of positive odd integers except 7 and 21, the atoms are:
- odd primes other than 7;
- 7p for p an odd prime at least 5 (including 49);
- 63 and 343.

For the proof, when 7 does not divide a composite, any proper factorization stays in the monoid. When exactly one 7 divides, join it to any prime factor p>=5 of the remaining factor; if anything remains, this is a proper factorization. If only threes remain, 63=7·3² is the first nonexcluded power, and higher ones factor as 63 times a positive power of 3. When at least two 7s divide, separate the non-7 part if nontrivial; a pure 7-power of exponent >=4 factors as 49·7^(a−2). The listed atoms themselves cannot factor into two allowed nonunits. This reasoning holds at every cutoff: all proper factors are smaller.

Every ordinal sum multiplies Hamilton counts because each Hamilton path visits its SCCs in transitive component order. Consequently any exact witness for each atom at most M proves all odd counts through M apart from the already excluded 7 and 21. Conversely any tournament witnessing an atom must have just one cyclic SCC, since every cyclic SCC has Hamilton count at least 3 and neither 7 nor 21 occurs. Enumeration of high-H strong classes is unnecessary. This is a reusable finite-range method, not proof that every atom is realized at all scales.

A biased transitive-board sample located candidates; no probabilistic implication is used. The following deterministic list is the certificate: (Hamilton count, order, hex arc mask), with bit binom(j,2)+i indicating i→j for i<j. E.g. H=63 has (8,fdfff8d), so it is not a further gap. There are 170 prime atoms and 34 composite atoms through 1023.

```text
3 3 5
5 4 35
11 5 1b7
13 5 2f5
17 6 79ff
19 6 78fd
23 6 6fc8
29 6 4357
31 6 71ab
35 7 f3fcd
37 6 6b76
41 6 6737
43 6 52aa
47 7 bb95
49 7 1dd667
53 7 1bbfb2
59 7 165fe4
61 7 182182
63 8 fdfff8d
67 7 177ebf
71 7 16fbb
73 7 163f7a
77 7 1b8848
79 7 19ff85
83 7 1d3beb
89 7 1b7faf
91 7 152e34
97 7 18bfbf
101 7 1f4d62
103 7 977ee
107 8 d5dc44b
109 7 1130a
113 7 5953e
119 8 7ff7d6e
127 7 6e9ce
131 7 1a298e
133 7 1e3a1b
137 7 199a25
139 7 10e4a2
149 8 d541366
151 7 19776c
157 7 14f1f5
161 8 7cf6fcc
163 8 3efb465
167 8 306c1c
173 8 3ddfceb
179 8 c7f5cdf
181 8 f5fff1b
191 8 fa375a2
193 8 fd47ffe
197 8 3a4f43d
199 8 dfaff46
203 8 77effaf
211 8 8bffa09
217 8 dff3ebb
223 8 6efc553
227 8 b2eb7f3
229 8 df63e51
233 8 6dc20d6
239 8 b725035
241 8 6b788b2
251 8 9bd7b49
257 8 4cb797f
259 8 65693e6
263 8 e5034b7
269 8 8b6dfb3
271 8 e7bfe58
277 8 b2abfdc
281 8 f1fbcfd
283 8 fa65ddc
287 8 ebe7fff
293 8 d557dd7
301 8 7af7bdb
307 8 4744f46
311 8 179d009
313 8 aa2fbd6
317 8 c9fafbf
329 8 616584b
331 8 5fae5da
337 8 ec9fbda
343 8 ceeaecd
347 8 c868984
349 8 7bf577f
353 8 9b7eafb
359 8 f820c92
367 8 328be14
371 8 8e95099
373 8 fb9f1ee
379 8 16459a1
383 8 6a4af6e
389 8 fdeefff
397 8 cb765d
401 8 e6e60ef
409 8 dcfe46d
413 8 fd3cceb
419 8 2f16e5d
421 8 cdf1459
427 8 c7f375f
431 8 3a2e610
433 8 e6a2278
439 8 64ab89a
443 8 c4efbf7
449 8 4b92b70
457 8 6a5a1f6
461 8 ac4e69d
463 8 f93393f
467 8 d4c5689
469 8 dccdd56
479 8 a14f27
487 8 78a1ddc
491 8 86cd233
497 8 166cc55
499 8 b4abad1
503 8 6af2355
509 8 aec2399
511 8 233794d
521 8 6486771
523 8 9de86ba
541 8 c51ff37
547 8 2f1d22c
553 8 f3c9e98
557 8 8af65e5
563 8 c2bbb11
569 8 c5d7739
571 8 5a634bf
577 8 87763b3
581 8 7836e7d
587 8 d468c73
593 8 1294750
599 8 b52bd55
601 8 cf65887
607 8 d93ba1e
613 8 446d512
617 9 2942bbfc9
619 9 f2ee0d5da
623 9 4ffbefb7a
631 8 947101b
641 8 352f3bf
643 8 d4acb72
647 9 e5ffddddd
653 8 e332f2d
659 8 f44592
661 8 d38faec
673 9 fcfbfffff
677 9 24cf37bf7
679 9 af3df6bb9
683 9 81a9a9f5b
691 9 cca437129
701 9 fbd5ff7ef
707 9 edfdffdfe
709 9 73dfd3bf7
719 9 46dee9d41
721 9 cfffb7c4a
727 9 d3d57bfda
733 9 fd7e7bbb2
739 9 cbf3ffdfd
743 9 8ecf3eff5
749 9 343be9da4
751 9 e807be7ff
757 9 fef5f747f
761 9 75f78e898
763 9 7ddfa3b6f
769 9 3d6d9c79
773 9 813d4fe85
787 9 440094465
791 9 3ff3d74df
797 9 80461f17c
809 9 63efeffbf
811 9 7d1bc8806
821 9 efd6fe73f
823 9 39fdce3e3
827 9 7ebdeac45
829 9 56dea9b98
839 9 f37082119
853 9 7fe56bdb0
857 9 5ff1faeb4
859 9 996f67e9
863 9 c7fff5b97
877 9 123c3ba64
881 9 5ddda354
883 9 f8ff1560f
887 9 757f6ff15
889 9 ddb7fedcc
907 9 febc371ce
911 9 6af4d5b64
917 9 d5190976d
919 9 ebdfbfeb2
929 9 df55bde61
937 9 feefafbff
941 9 beecf7fef
947 9 6eb7dbaee
953 9 fdfdfefff
959 9 fcdfa3ba2
967 9 f7faf83d5
971 9 f5e4b2fe
973 9 e7494f079
977 9 afb6dfbed
983 9 fbfab7777
991 9 febddf7ae
997 9 ddfdf5cfb
1009 9 b8cfff7f4
1013 9 1108cb7e2
1019 9 7dfcebbfe
1021 9 f76055e54
```

Replay (set rows to the preceding string):
```js
const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const atom=n=>n>1&&((n!==7&&prime(n))||(n%7===0&&n/7>=5&&prime(n/7))||n===63||n===343);
const seen=new Set([1]);let size=0;
for(const row of rows.trim().split("\n")){
  const [hs,ns,mask]=row.split(" "),H=+hs,n=+ns,M=BigInt("0x"+mask);
  if(seen.has(H)||!atom(H)||n>9)throw Error("certificate row "+H);
  const arc=(i,j)=>i<j?Number((M>>BigInt(j*(j-1)/2+i))&1n):1-Number((M>>BigInt(i*(i-1)/2+j))&1n);
  const memo=new Map();
  function p(s,j){
    if(!s)return 1;let k=s*n+j;if(memo.has(k))return memo.get(k);
    let v=0;for(let i=0;i<n;i++)if((s>>i&1)&&arc(i,j))v+=p(s^(1<<i),i);
    memo.set(k,v);return v;
  }
  let v=0;for(let j=0;j<n;j++)v+=p(((1<<n)-1)^(1<<j),j);
  if(v!==H)throw Error("wrong count "+H);seen.add(H);size++;
}
if(size!==204)throw Error("size");
for(let i=3;i<=1023;i+=2)if(atom(i)&&!seen.has(i))throw Error("missing atom "+i);
for(let i=3;i<=1023;i+=2)if(seen.has(i))for(let j=3;i*j<=1023;j+=2)if(seen.has(j))seen.add(i*j);
for(let i=1;i<=1023;i+=2)if(seen.has(i)!==(i!==7&&i!==21))throw Error("closure "+i);
```

Archive lenses: [joint substitution cost](https://github.com/eliottcassidy2000/math/commit/4c3ea9593906d8496ed9b4be1387d0ac211fbc74) distinguishes decomposable constructions from primitive inputs; [derangement gluing](https://github.com/eliottcassidy2000/math/commit/c2d36cf6f155c0d6910fce19dc70e0803f2a6984) links a scalar composition law to its marked blocks; [reverse-Markov max-gap](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) warns that a distributional search does not certify a universal finite range. The masks, not the search distribution, certify the range here.
