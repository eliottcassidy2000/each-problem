# Exact finite-prime guard densities by weighted prime-axis elimination
2027-01-02. Answers the weighted-guard forest question on the five high-efficiency progressions from 7f36c2fb73a529ea0dd034d79bb583b4c97bfbce. Computes exact rational survival fractions for ALL primes <=10,000, not merely lower bounds. These are finite-sieve probabilities, not prime densities.

For each small odd prime q not dividing k, let d=ord_q(2) and find the unique r mod d such that k 2^r=-1 mod q, if present. Restrict n=a+Lt. With g=gcd(L,d), the guard is impossible if g does not divide r-a; otherwise it becomes the one class t=(r-a)/g*(L/g)^(-1) mod d/g. A modulus one guard kills the whole progression. None occurs for these five inputs.

**Exact factor graph.** Let P_p be the largest p-power dividing a residual modulus, over all residual guards. By CRT, uniform t modulo the full guard lcm equals independent uniform coordinates x_p modulo P_p. A guard becomes a conjunction of its named prime-axis tests x_p=s mod p^j. The indicator of avoiding the guard is 0 on that conjunction and 1 otherwise. The required numerator is exactly the sum of the product of these indicator factors over all coordinate choices; denominator prod P_p. No independent-guard approximation.

Each coordinate has a much smaller exact atom partition: two residues are equivalent iff every test on that axis has the same Boolean answer. Since all tests on an axis are nested or disjoint p-adic cylinders, this uses at most one plus the number of distinct tests, not P_p. One may compute each atom's integer weight by subtracting immediate subcylinder sizes from its parent; for these small residual moduli we literally enumerated residues x_p=0..P_p-1 and grouped by bit pattern. Give each atom its multiplicity when summing. Eliminate any single-axis guard by deleting its forbidden atoms. Repeatedly delete a guard if some named test is now impossible, or drop any test that holds on every remaining atom; newly single-axis guards can again be absorbed. The weight denominator is the ORIGINAL product P_p, not the surviving domain sizes.

**Exact variable elimination:** choose an axis p, join all factors touching p, sum the resulting product over p's atoms weighted by their multiplicities, and replace the joined factors by that function on the union of their remaining axes. This is a standard finite distributive identity. If no factor touches p, just multiply the scalar count by the sum of its allowed multiplicities. A weighted-width-minimizing order reduces computational cost but changes no count. If all atom counts are bounded by d and induced width by w, a join has at most d^(w+1) entries; more accurately use the product of actual atom counts. All intermediate entries are nonnegative integers. This is an exact small-domain guard compiler even when the original lcm is astronomically large.

## Actual five-lane results
```
k      a      L      density rounded DOWN (9 places)  original guards
21181  596   936   0.334802154  218
22699  2462   4648   0.038736265  275
24737  2431   3960   0.519634011  182
55459  162   644   0.085479364  293
67607  91   392   0.047459226  301
```
The earlier forest lower bounds .313410,.034858,.483825,.081231,.045062 are all safely below these exact densities.

Exact reduced rational numerator/denominator entries, with peak join assignment count and total assignment visits:
- 21181: 35727072961581231061543737953844625717211448443207920868526493390798582131758804181045687678207995122742019413884965672400490250241769213074679590216793158930224509592814978760445247218652810045255300292269849510733466217125464604418286740495726295522769968824320000000000000000000000000/106711000670059318337497435885033854026687041721444981578550149881843209729570703195860137372590101269648309659632395512437994982248685779289669711903733720096244654465250658086503218791578204917570656307344258380844231817948345833088477935705748701845031729693007919209210419495328604289
  Peak=1681680, total=5072530, axes=139.
- 22699: 2182185619657163667738314264646288664243284019521489957263655946363049543081871229078394401320100106185230938714901160726303306351633198713088953338385447940103445895545508836584156279037051150418944611645749041561600000000000000000000000/56334434431911955325370378141573331606286154034072991823146680899354970009055704980704928096301152026827221627684630682476212995425495257116834819295191672898791435120873841613718096585047738492636879310906787878897061618372110728337288439
  Peak=6336000, total=11305513, axes=150.
- 24737: 396866601592181181312740322798563357741062397804831805351997302162863095123023450142427558139023916703158095303737695279991214917273821308858494319731889443282636198439199589376417434672974227041671955158433779466018072539037877529477120000000000000000000000/763742543239260394033859119656293139634630815131048436172186731867474908588123608839862028349676056128242104365628378481072301887338066988957667936685547288591793401502344760751284261781326844795991682535340126814920991461923081800915965483890297170570475671
  Peak=112320, total=306815, axes=126.
- 55459: 6273799986053214374475203057502405035828951905593564911236772204070152363055817069139760265473011477667113763911027668676784467908855995098168958676094102796853903186223420683912760280712813720158160624833339101483638945927186099234335463428110349613932181369954083332342434033350929113153536000000000000000000/73395491926731950975925372970144953461003437615737111939014624509588917106294168864635047275435904134398210509551210884630794278912001583035896003533468817919509917566781736839159641714662340438171150010850777764222182312379430923049539520498990721508438788323803531908324757062463808493585879668152534066622439
  Peak=899756, total=2514307, axes=167.
- 67607: 40107146821109087474383529599666575971767173635053543559182373555376109686318032538824731547400185752669947142040631573262434878176159661225250189489523790464521651452785052963105262503956205797330032744406076303407690460586324955249392349662967463578441441948343428040813529536240025600000000000000000000000000/845086407086742048309037563655332488858965842851888699483926416035502743800614813906948779769471549768330785737590563053814614340493010065866767079176191064501156531194856135697192209597870139787762938944575767774642890143962772469693367732614415035780752738742915207403398938988302266849418927821444177881468667
  Peak=33792000, total=62242452, axes=157.

For 21181 and 24737 use naive weighted-minimum-bag ordering on the unpruned axes; for 22699,55459,67607 use the single-axis reductions described above (remaining 86,83,117 guards respectively), and choose the following explicit elimination orders (all axes included, even disconnected):
```
22699: 2,7,79,89,97,101,109,113,127,131,137,139,149,151,163,173,179,181,191,193,211,223,227,233,239,241,251,257,271,277,281,293,307,311,313,331,349,359,367,409,419,431,439,443,467,491,503,509,523,593,601,613,641,653,659,661,683,719,727,733,743,751,761,769,797,823,829,853,857,863,887,941,953,971,997,1033,1039,1049,1061,1063,1087,1091,1093,1103,1117,1123,1151,1171,1321,1423,1427,1433,1439,1451,1481,1499,1511,1543,1553,1579,1583,1597,1607,1733,1777,1901,1931,1973,2017,2129,2141,2273,2399,2543,2693,2753,2903,2963,3023,3389,3539,3821,3863,3911,4019,4073,4373,4391,4943,3,17,53,103,29,37,43,107,41,71,61,59,31,11,19,67,5,13,23,47,73
55459: 3623,83,2141,307,443,4349,1321,1777,1583,1103,743,569,461,2753,2017,4373,1223,1361,4919,3449,239,1093,719,1409,1451,1601,2129,1327,491,419,2819,1733,1019,263,1013,3761,2969,4211,2273,1559,3389,173,2543,3851,4871,3539,4073,1187,1453,2903,499,3413,4793,653,3359,1031,4409,1423,761,3593,2003,1889,1429,1289,1283,643,1297,479,593,4733,659,647,1427,1499,3299,1439,2339,2399,2063,487,773,1033,853,431,467,271,1117,293,1553,1607,751,101,661,1171,149,683,1061,863,347,1613,151,727,379,641,139,233,401,1063,1481,193,947,181,199,281,7,769,631,53,109,523,127,331,601,937,409,211,349,167,613,439,227,311,79,317,157,179,29,223,191,131,71,103,97,137,277,197,367,107,73,113,67,47,89,241,43,41,59,37,3,61,19,17,13,2,5,31,11
67607: 307,797,61,281,3821,743,1061,2741,79,2969,2003,149,229,1117,137,2753,769,349,3359,1103,2339,2393,4211,43,1811,409,1327,107,4481,1433,907,1889,1451,3539,313,1223,3389,523,197,233,857,883,241,4871,809,271,3851,1429,227,191,397,337,719,181,193,127,1579,461,4073,953,683,1427,599,619,733,2939,4733,661,829,467,1559,641,103,1171,97,1511,433,1601,4271,2063,179,109,853,367,491,607,199,263,277,593,2963,317,3329,1607,443,439,151,1901,311,2129,1549,431,1481,479,1553,2399,173,29,739,3863,2543,773,937,2819,1439,947,1093,557,1973,139,1193,4943,1499,157,1321,503,73,823,239,727,4919,331,71,1987,1013,131,601,1201,2,113,47,89,37,17,83,101,41,23,13,59,31,5,11,3,19,53,67
```
These orders are not certified minimum-width; any order computes the same rational result. All counts computed by BigInt literal factor products and sums. Independent small controls: 1000 randomly generated CRT banks of moduli dividing 360/180, compared exact prime-axis atom enumeration against direct period replay, zero failures. (Some moduli involve 8 and 9 simultaneously; full lcm is at most 360.) Actual first-million-t direct cross-check:
- 21181: 334783 survivors among 1,000,000 consecutive t; first t=1, n=1532.
- 22699: 38792 survivors among 1,000,000 consecutive t; first t=71, n=332470.
- 24737: 519673 survivors among 1,000,000 consecutive t; first t=0, n=2431.
- 55459: 85522 survivors among 1,000,000 consecutive t; first t=17, n=11110.
- 67607: 47506 survivors among 1,000,000 consecutive t; first t=5, n=2051.

**Direct prime-discovery control.** Every one of those first small-bank survivors is composite. Extend the literal modular search through primes <=2,000,000:
- 21181,n=1532: proper divisors 11299.
- 22699,n=332470: proper divisors 17257.
- 24737,n=2431: no divisor <=2,000,000; base-2 Fermat rejects, modular residue reduced further mod 10^12 is 521883948287 (not 1).
- 55459,n=11110: no divisor <=2,000,000; base-2 Fermat rejects, modular residue reduced further mod 10^12 is 113319722185 (not 1).
- 67607,n=2051: no divisor <=2,000,000; base-2 Fermat rejects, modular residue reduced further mod 10^12 is 798427494598 (not 1).
The actual base-2 test computes 2^(N-1) mod N and checks equality to 1 before printing the short residue. These are five genuine negative candidate tests, not absence proofs in their progressions.

Reproduction pseudocode for the entire exact counter:
```
for each q prime<=10000:
  generate table of powers of 2 modulo q until 1 returns
  if k not divisible by q and -inverse(k) is in table:
    d=len(table); r=table[-inverse(k)]
    g=gcd(L,d)
    if (r-a)%g==0:
      m=d//g; s=((r-a)//g * inverse(L//g,m)) % m
      save guard(m,s)
for each prime p appearing in any m:
  P[p]=largest p-power dividing any m
  tests[p]=distinct (p^j,s%p^j) from each guard
  atoms[p]=histogram(tuple(x%v==r for (v,r) in tests[p]) for x in range(P[p]))
make factor for each guard, zero iff all its named tests hold
absorb one-axis guards and simplify to fixed point if desired
count=1
for p in elimination_order:
  F = factors touching p
  B = union of their other axes
  new[b] = sum(atoms[p][j] * product(f(b,j) for f in F) for j in remaining_atoms[p])
  delete F; add new (or accumulate scalar)
return count/product(P[p])  # exact integer numerator and denominator
```
This resolves exact finite-bank density for the five candidate clocks and gives an explicit treewidth-sensitive compiler, but not a prime witness or the all-height Sierpiński conjecture.
