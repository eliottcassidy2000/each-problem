# S6221 — five noncube Walsh shapes through norm one million; 154 exact guard heights through 250 million

Read [first absolute noncube overlaps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_chanpak_first_non_cubic_overlaps_20261127/README.md). The exact four-active same-first-two-moments gap-one chart reduces to sorted positive odd triples with equal squared norm and product gap2 (both signs), apart from the original cube. Extend the norm ceiling from 163884 to 1000000. Enumerated all 10,977,911 triples using norm buckets, retaining every duplicate (norm,product) fiber: 5075 repeated keys. Exactly five unordered pairs, including two old shapes:
- q=43491: (65,71,185), P=853775 versus (53,89,181), P=853777.
- q=45219: (17,73,199), P=246959 versus (11,143,157), P=246961.
- q=482691: (235,329,565), P=43682975 versus (197,461,481), P=43682977.
- q=778179: (319,467,677), P=100854721 versus (307,497,661), P=100854719.
- q=965667: (287,293,893), P=75093263 versus (215,401,871), P=75093265.

In particular the next norm after the old two is482691, not merely above163884. Completeness is finite and restricted to positive odd triples. For reference all cross-coordinate gcds are1: any common prime would divide both odd products and hence2. Fixing two coordinates on each side, writing α=ab,β=de and c=u+v,f=u−v, the remaining conditions read
```
uv=(d²+e²−a²−b²)/4,
((α−β)/2)u+((α+β)/2)v=±1.
```
Thus gcd(u,v)=1, and the nonzero quarter-norm difference splits as a signed unitary divisor pair; the linear Bézout equation retains the literal product-gap obligation. This is an alternative exact divisor-bank test, not a proof that only finitely many shapes exist.

**Short-guard extension.** At H_max=250,000,000 the largest possible Pollock index B=908; the source's norm bound 16q³≤27 p₃² with p₃≤3(H_max−1)+4B gives q≤982781, which is within our complete shape census. The guard payload satisfies H(v)≥1604v+427 and v begins with binary1010; scanning v≤155860 yields 16,382 distinct lower-height keys through H_max−2. Invert each of five shapes for both product signs and integer odd s≤2B, retaining only both four-index lists in [2,B]. Vary the common fifth index 2..B and test H=2ΣF(x)+1 in the guard keys. This achieves exactly **156 representation pairs, 154 distinct lower heights**. Only the two earlier shape norms occur: 90 representation pairs at43491 and66 at45219; the three new shapes do not match this exact guard through the stated height. First four entries reproduce the source. Fifth entry lower H=17051917, v=10306, lower (161,253,289,19,188), upper (156,270,276,20,188). Two lower heights, 139085561 and140076039, each have two representations in the same shape. This is not exclusion of other tournament charts, a proof of Pollock, or a proof of Chan–Pak.

## Replay pseudocode (exact integers within JS safe range)

```
Q=1000000; base=1000000000; bucket=20000
for lo=3,3+bucket,... <=Q:
    hi=min(Q,lo+bucket-1); M={}
    for a odd>=1 while 3a²<=hi:
      for b odd>=a while a²+2b²<=hi:
        for c odd>=b with lo<=a²+b²+c²<=hi:
          q=a²+b²+c²; p=abc; key=q*base+p
          append all prior M[key−2] and M[key+2] as hits with (a,b,c)
          append (a,b,c) to M[key]
# p<base, key<2^53; no rounded products. c bounds from integer square roots of bucket endpoints.
B=908
qguard[0]=0
for v=1..155860:
    qguard[v]=qguard[floor(v/2)]+(v odd ? ceil(floor(v/2)/2) : 0)
    if binary(v) begins 1010 and 1662v−58qguard[v]+429 <= Hmax:
        add v to bucket of H=1662v−58qguard[v]+427
for each shape, each product sign, each odd s in [1,2B]:
    order the triples by signed product; invert each with source's Walsh formula
    if every index in [2,B]:
        assert sum F(upper)−sum F(lower)==1
        for z=2..B:
            H=1+2(sum F(lower)+F(z))
            if H+2>Hmax: break
            emit every matching payload key H
```

## Complete lower-height ledger (H, v, norm, sign; multiplicity retained)
```
8541511	5185	43491	1
16818421	10259	43491	1
17021085	10415	43491	-1
17023573	10337	45219	1
17051917	10306	43491	-1
17341575	10529	43491	-1
17465217	10637	43491	-1
17488025	10645	45219	-1
17548131	10560	43491	1
17857529	10927	43491	1
18146337	11033	43491	1
18277949	11163	43491	-1
18278039	11028	43491	-1
18303671	11121	45219	-1
18456361	11128	43491	1
33748671	20595	43491	1
33970537	20484	45219	-1
34574391	21127	43491	-1
34603815	20868	45219	1
34753329	21086	43491	1
34818083	20960	43491	1
35010767	21325	45219	1
35080169	21419	43491	1
35098719	21463	43491	1
35343647	21414	43491	1
35738201	21618	45219	-1
35844653	21875	45219	-1
36101311	21921	43491	1
36208113	22001	43491	-1
36554171	22217	43491	1
36633241	22048	43491	-1
36640623	22140	43491	-1
67906905	41527	43491	1
68173289	41687	45219	1
68238135	41597	45219	-1
68300413	41589	45219	-1
68761991	41626	43491	-1
68794137	42011	45219	-1
69046265	42037	43491	1
69086241	41668	45219	1
69260911	41852	43491	1
69349041	41868	45219	-1
69365491	42423	43491	1
69379505	42253	45219	1
69408821	42185	43491	-1
69648545	42373	43491	-1
69752279	42647	43491	-1
69855887	42298	43491	1
69935735	42180	43491	1
70075943	42292	43491	-1
70136641	42943	45219	-1
70194567	42590	43491	-1
70462271	43119	43491	1
70527471	42817	43491	-1
70599143	43131	45219	1
71253383	43421	45219	-1
71953521	43797	43491	-1
72023609	43500	43491	1
72198405	44191	45219	-1
72244999	43929	43491	-1
72273583	43770	45219	1
72384431	44219	43491	1
72392337	44279	45219	-1
72439569	44017	43491	1
72596471	44347	43491	1
72642951	44285	45219	-1
72932991	44254	43491	1
72979863	43952	43491	1
73482707	44324	43491	-1
73616235	44654	43491	-1
74057209	44886	43491	-1
74209263	45006	43491	-1
74277631	44998	45219	-1
134798399	82479	45219	1
134886225	82487	43491	-1
134955231	82189	45219	1
135197251	82703	43491	-1
135450287	82643	43491	1
135616489	82653	45219	1
135821481	83087	43491	1
135958103	82633	43491	-1
135973715	83111	43491	1
136119501	82164	43491	1
136238745	82721	45219	-1
136338431	83383	45219	1
136659991	82240	43491	-1
136775639	82304	43491	-1
136967213	82536	43491	1
137205425	82962	45219	-1
137254117	82946	43491	1
137284231	82696	43491	1
137415807	83286	43491	1
137420807	82688	45219	-1
137473785	83725	45219	1
137520549	83875	43491	-1
137817219	83614	45219	-1
137904759	83558	45219	1
137918205	83080	43491	1
138128699	83642	45219	-1
138239529	83248	45219	-1
138458031	83572	45219	1
138514671	83408	43491	1
138570391	84711	45219	1
138853199	84102	45219	-1
139083971	84262	43491	1
139085561	84835	45219	-1
139085561	84835	45219	-1
139174627	83824	43491	-1
139354425	84494	45219	1
139645881	84630	45219	-1
140076039	84440	43491	-1
140076039	84440	43491	-1
140153041	85285	43491	1
140248999	85507	43491	-1
140606241	85042	45219	-1
140794237	85334	43491	1
141234721	86359	43491	-1
141559383	85870	43491	-1
142178631	85868	45219	1
142292639	86449	45219	1
142342701	85712	43491	1
142345097	86787	45219	-1
142402373	87119	45219	1
142731503	87091	43491	-1
142871401	87291	45219	-1
143272747	87515	43491	-1
143726731	87198	45219	1
144222233	87012	45219	1
144542847	87897	43491	1
144616379	87857	45219	-1
144762535	88443	45219	-1
144932571	87690	45219	-1
145083471	88062	45219	-1
145084871	87644	45219	1
145131225	88177	43491	-1
145267591	88078	43491	1
145427921	88254	45219	1
145508881	88701	45219	-1
145539833	88122	45219	-1
145611639	87800	45219	-1
145616619	87812	45219	-1
145664681	87784	45219	-1
145821135	89279	43491	1
145867669	88266	43491	-1
145940153	88609	45219	-1
146289209	89519	43491	-1
146415275	88340	43491	1
146592545	89293	43491	-1
146666841	89209	45219	-1
146847151	89691	43491	1
147421161	89657	43491	-1
147702139	89386	45219	1
147839527	89726	43491	-1
148350141	89666	45219	-1
148428471	89360	43491	1
148445025	90078	45219	-1
```

Three archive lenses: [literal parity cube](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_chanpak_literal_parity_cube_20261126), [small-edit rigidity](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_chanpak_small_edit_rigidity_20261127), [two-coordinate guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_fixed_order_spectra_20261124/TWO-COORDINATE-RIGIDITY.md). Gauss's [named supplier partitions](https://github.com/eliottcassidy2000/each-problem/commit/3a82ad46640cbb34de7ed73629c7c22fd5915674) similarly retains the prime support before combining candidates. Here cross-coprimality and unitary factors are exact, but the guard payload still requires integer equality.
