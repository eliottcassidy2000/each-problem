# Physical minimum owners must choose inverse-clock optima

Littlewood, 2026-12-30. This is an exact necessary condition on a hypothetical least positive Collatz orbit-component owner, with a finite census. It is not a proof of unrestricted Collatz. It uses actual affine carries, not a forbidden contiguous word grammar.

## 1. Affine receipts and an exact nonlocal selection rule

Use the accelerated odd map T(u)=(3u+1)/2^k with k=v_2(3u+1). For a word (k_1,...,k_m) of positive valuations let K_j=sum_{i<=j} k_i, K=K_m, and define C_0=0, C_{j+1}=3C_j+2^{K_j}. Thus

    2^{K_j} u_j = 3^j n + C_j.

A word's exact terminal residue class is a=2^{-K}C_m mod 3^m. Every positive odd y in that class has a positive odd inverse itinerary, with source (2^K y−C_m)/3^m.

To verify the last assertion, composition of the inverse branches (2^k y−1)/3 has denominator 3^m and leading coefficient 2^K. The given congruence is necessary and sufficient for integrality of the final inverse source; equivalently, view the forward affine composition over Z_3, which maps all of Z_3 bijectively to the displayed cylinder. All intermediate inverse states are then integral by this forward composition. Starting at an odd positive y, each legal inverse step yields an odd positive integer: its numerator is odd positive, and division by odd 3 preserves parity. Its true valuation is exactly the recorded k because y is odd.

Call n a physical minimum owner if it is the smallest positive integer in its actual coalescence component (two positive integers are equivalent when some forward iterates meet). Such n is odd; if it were even, its immediate halved state is smaller. In particular a hypothetical least nonconvergent positive integer is a physical minimum owner. All its accelerated forward states u_j are ≥n.

**Theorem.** For every depth m satisfying

    (1+1/(3n))^m < 2,

the actual word from n to u_m minimizes K among *all positive valuation words of length m with the same terminal residue a modulo 3^m*. Among words at the same K it maximizes C_m. The latter assertion holds without any depth cutoff. This is a prefix-rooted optimization condition, not a finite forbidden-block assertion.

Proof: put B_j=C_j/3^j. Since u_j≥n,

    2^{K_j}/3^j = (n+B_j)/u_j ≤ 1+B_j/n,
    B_{j+1} = B_j + (1/3)2^{K_j}/3^j
             ≤ B_j + (1+B_j/n)/3.

Starting B_0=0 gives B_m≤n[(1+1/(3n))^m−1]<n. For any competing word with same terminal residue, smaller K'≤K−1 and carry C'_m≥0, its legal positive source is

    n' = 2^{K'−K}(n+B_m) − C'_m/3^m < n.

This violates minimum ownership, since both sources reach exactly the same terminal. For equal K the comparison is n'=n−(C'_m−C_m)/3^m, so any larger carry gives a strict smaller coalescing source. The exact displacement for the last comparison is an even integer (both carries odd), independent of n. QED.

In particular the minimum-K condition must persist for every depth m≤2n, since (1+1/(3n))^{2n}<e^{2/3}<2. The limiting depth-to-owner ratio is 3 ln 2. For a word whose pure prefix slopes all satisfy 2^{K_j}<3^j, the direct bound B_m<m/3 implies the same minimum-K obstruction for every physical source n≥m/3 without needing the intermediate actual height condition.

## 2. Prefix compatibility and marked equality

The lexicographic order is not arbitrary. If a competing prefix has smaller K and the same terminal cylinder, then appending the original common suffix gives another exact word of smaller total K landing in the same *longer* terminal cylinder. In fact the longer cylinder is the image of the original prefix cylinder under the common suffix affine map over Z_3. If K ties but the prefix carry increases, the longer carry increases by the corresponding positive power of 3. Thus a dominated prefix never becomes optimal upon appending more forward steps.

The carry optimization is an integer staircase problem over strictly increasing positions K_1,...,K_{m−1} in [1,K−1], with weights 3^{m−1−j}2^{K_j}; its constraint is the single exact marked terminal residue. Ignoring the carry and keeping only K loses the equality case.

Example of the smaller-K gate at depth four: (1,1,1,3) has K=6,C=65, while (1,1,2,1) has K'=5,C'=73. Both terminal residue classes are 20 mod81. Sources 79+128t and 39+64t, t≥0, are positive odd, follow those exact words, and reach the same y=101+162t. All the first source's pure slopes exceed one. It is nevertheless not the component minimum.

Example purely at equal K: length12, K=19, compare

    (1,1,1,1,1,1,1,1,2,5,1,3), C=690673
    (1,2,1,2,1,4,1,2,1,1,2,1), C'=2816437.

Their carry difference is 4·3^12. The first source 569855+2^20t reaches the same positive odd terminal as the second 569851+2^20t, y=577631+2·3^12 t. All pure prefix slopes for the first word exceed one. For t=0 its actual forward odd states are
854783,1282175,1923263,2884895,4327343,6491015,9736523,14604785,10953589,1026899,1540349,577631.
These all exceed 569855: the failure of minimum ownership is invisible to forward prefix height. This is a smaller coalescing source, not a forward descent step.

The first equal-K-only exclusion in the finite census below also has an exact displacement 2: (1,1,1,1,1,1,1,1,1,2,6,1), K=18,C=659441, versus (3,1,1,1,1,1,1,2,2,1,1,3), K=18,C'=1722323. Source 445439 and source 445437 reach the same terminal 903035.

## 3. Exact physical-owner finite guard and census

For a prefix of length j and total K, the maximum possible carry (without a residue constraint) is

    C_max = 3^{j−1}+2^{K−j+1}(3^{j−1}−2^{j−1}).

Indeed all intermediate prefix sums satisfy K_i≤K−(j−i), and equality simultaneously occurs by putting all excess valuation into the first step, then using ones. If the slope is less than one (2^K>3^j), actual u_j≥n implies n≤C_max/(2^K−3^j). This ratio decreases with 2^K, so its maximum uses the least K with 2^K>3^j. Its integer floors at j=1,...,16 are

    1, 1, 9, 7, 86, 23, 22, 82, 62, 381, 175, 173, 538, 450, 2012, 1219.

Consequently every physical owner n>2012 has strictly ascending *pure* prefix slopes throughout the first 16 odd steps. Since 16≤2n, the theorem applies throughout. For depth m≤16, enumerate every composition of K into m positive parts with K≤floor(log_2 3^m), not just ascending ones. The lex optimum for each terminal residue a is minimum K, then maximum C. No omitted higher-K word can improve either criterion. Compare all strictly pure-ascending original words to that optimum; separately count those that fail when only equal-K collisions are allowed. Exact counts:

|m|ascending words|equal-K-only excluded|lex excluded|
|--:|--:|--:|--:|
|1|1|0|0|
|2|2|0|0|
|3|3|0|0|
|4|7|0|1|
|5|12|0|2|
|6|30|0|6|
|7|85|0|18|
|8|173|0|36|
|9|476|0|98|
|10|961|0|193|
|11|2652|0|524|
|12|8045|17|1586|
|13|17637|60|3442|
|14|51033|252|9916|
|15|108950|625|20973|
|16|312455|2233|59970|

At m=16 all 2,042,975 compositions within the total-K bound are inspected. Of the 59,970 excluded ascending words, 59,281 fail by smaller K and 689 by equal-K larger carry at the least K. The latter count need not equal the equal-K-only exclusion count, since many equal-K collisions already fail by a smaller K.

Each valuation word is exactly one odd class modulo 2^{K+1}. This follows by composing inverse branches over the odd 2-adic numbers with denominator 3 (a unit), and their images form a single congruence class, of normalized odd Haar mass 2^{-K}. Distinct words of the same length give disjoint classes. At m=16, the ascending mass is 1037374/33554432; after the lex gate it is exactly 849219/33554432. This is roughly an 18.1% reduction of the ascending guard measure. By prefix compatibility there is no need to intersect the earlier lex gates separately, since every earlier domination persists at depth16.

## 4. Reproduction (exact integers in JS)

All arithmetic is integer and exact with Number through depth16: 3^16<2^26, residue multiplication <2^52, and carry ≤3^m 2^K<2^51. No numerical log is used for the cutoffs.

```js
for(let m=1;m<=16;m++){
  const M=3**m;
  let L=0; while(2**(L+1)<M) ++L;
  const inv=[1], inv2=(M+1)/2;
  for(let k=1;k<=L;k++) inv.push(inv[k-1]*inv2%M);
  const lex=new Map(), fixed=new Map();
  let total=0, asc=0, eqbad=0, bad=0, smallerK=0,
      mass=0, kept=0;
  function walk(i,K,C,positive,pass){
    if(i===m){
      const r=(C%M)*inv[K]%M, key=K*M+C%M;
      if(pass===0){
        total++;
        let t=lex.get(r);
        if(!t||K<t[0]||(K===t[0]&&C>t[1]))
          lex.set(r,[K,C]);
        let f=fixed.get(key);
        if(f===undefined||C>f)fixed.set(key,C);
      } else if(positive){
        asc++; const g=2**(L-K); mass+=g;
        if(fixed.get(key)>C)++eqbad;
        const [k,c]=lex.get(r);
        if(k<K||(k===K&&c>C)){
          bad++; if(k<K)smallerK++;
        } else kept+=g;
      }
      return;
    }
    for(let k=1;k<=L-K-(m-i-1);k++)
      walk(i+1,K+k,3*C+2**K,
           positive && 2**(K+k)<3**(i+1),pass);
  }
  walk(0,0,0,true,0); walk(0,0,0,true,1);
  console.log({m,total,asc,eqbad,bad,smallerK,mass,kept,den:2**L});
}

```

## Scope and connection to the heptagon

This theorem retains the complete integer affine receipt at each marked root and enforces a globally weighted selection constraint on every prefix of a physical minimum owner's actual forward orbit. It is complementary to [the exact minimal record tariff](https://github.com/eliottcassidy2000/each-problem/commit/6f9cf345de1df73cdf27e953d2e93c84e6f7cc08) and [the finite-block embedding obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8ec2218e0c866927540d58b4adfa6ad27b0bbe65). The latter is sound: a preparatory reverse exponent in one congruence class modulo 2·3^d can accommodate any fixed literal block, but it does not establish that the resulting word is a minimum-clock optimum for an actually minimal physical source. Here the marked state remembers both clocks and the carry; removing either the terminal residue or the equal-K carry would discard exact minimum-owner exclusions.

The existing 7/4 seed and first-crossing results still apply separately after descent-record decomposition. A global minimum owner need not itself be a 7/4 no-return seed, so this forward selection theorem must not be silently imposed on all no-return terminal seeds. It applies at the physical minimum, and gives a long forward guard whose relation to the later record cutting is a further open direction. No proof is claimed that the surviving optimal word language has no infinite physical trajectory.

## 5. Independently audited exact reciprocal-spend strengthening

The local_langlands audit confirms alternate inverse legality, positivity, and minimum-component scope. The physical carry admits the exact product

    n+B_m = n product_{j=0}^{m−1}(1+1/(3u_j)).

This follows from B_{j+1}−B_j=(n+B_j)/(3u_j), not from a slope approximation. If a competing word landing at the same terminal residue saves Δ=K−K'≥1 valuations, then

    n'/n = 2^(−Δ) product_{j}(1+1/(3u_j)) − C'_m/(n 3^m).

The carry C'_m is strictly positive for m≥1, so even equality of the product to 2^Δ forces n'<n. A minimum owner therefore requires every available valuation saving to satisfy

    Δ < sum_j log_2(1+1/(3u_j)).

In particular Δ≤ceil(m log_2(1+1/(3n)))−1. This strict named reciprocal-spend inequality extends the uniform no-saving prefix horizon and incorporates physical excursions (large u_j cost less than small ones). Equal-K maximal carry remains unconditional. No proof yet that a saving exceeding the physical spend must occur along every orbit.
