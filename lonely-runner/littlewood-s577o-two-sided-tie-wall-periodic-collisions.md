# Two-sided polygon tie-wall quotient, physical lifts and corrected optimum census (S577o)

**Scope:** observer-deleted even polygon, local clock realizations, and two specific speed sets. No unrestricted Lonely Runner proof. [Actual S577o](https://github.com/eliottcassidy2000/math/commit/acb9a9db957c53eb6aaf6366891fd135ebd7b0ae), both scripts, output and reflection read. The source's 33 ordinary and 15 self-converse classes at order13 are correct for the unmarked single-side completion bank. The antipodal pairs are (i,i+7), not (i,14−i). Its physical optimum script picks the first optimum and reverses the actual sign of the antipodal infinitesimal derivative (see below). We now track both sides jointly, and all optimum phases for its two named speed sets.

## 1. One-side quotient (prior result, included to fix the chart)

Write n=2m, L=m−1. Sites 1..2m−1 on the n-circle; site 0 omitted. Orient a strict clockwise short arc toward its successor. Diameters (i,i+m) for 1≤i≤L are free; b_i=0 means regular completion i+m→i, b_i=1 is its reverse. Any completion is a round tournament: every out-neighborhood is the next consecutive segment in the occupied-site cyclic order and each of the two neighbor sets is transitive. The cyclic order is unique: start at a named vertex, its outneighbors must appear next in their unique transitive order, then its inneighbors in their unique transitive order. Thus any isomorphism preserves the cyclic order up to rotation.

Cyclic centered outdegree word is (b,0,−b), with center m−1. This word determines all arcs (consecutive out-neighbor lengths). If b=0^a t 0^c, t=trim(b) obtained by deleting leading/trailing zeros, the word rotates to (t,0^(a+c+1),−t,0^(a+c)). If nonempty, all positive marks occupy one run-sector between negative marks, so anchor at the first positive after the negative sector and read to its last positive. This retrieves t uniquely. Empty is the carousel. Conversely equal t yields a rotation isomorphism. Under converse, reverse both order and signed degrees, so type t goes to reverse(t). This independently recovers [Lagrange's exact single-side quotient](https://github.com/eliottcassidy2000/each-problem/commit/ada3f8b05547614b60ea57aef0da651191c24faa). In particular at L=6 there are 1+2^5=33 ordinary chart classes, of which 1+1+Σ_{l=2}^6 2^ceil((l−2)/2)=15 self-converse. The new result concerns the *ordered pair* of two physical one-sided limits.

## 2. Exact two-sided collisions

For any b in {0,1}^L put T(b)=(trim(b),trim(complement b)). This is precisely the pair of isomorphism types for the positive and negative t perturbations of a fixed lifted chart; see section4. Write sigma(L)=sum of divisors and tau(L)=number of divisors. Then:

- Every fiber of T has size at most two.
- The double fibers consist exactly of b=(1^a0^c)^s and b'=(0^c1^a)^s, where a,c,s positive integers and s(a+c)=L.
- Number of ordered distinct two-sided types = 2^L−sigma(L)+tau(L).
- Number of unordered distinct two-sided types = (2^L−sigma(L)+tau(L)+e_L)/2, where e_L=tau(L/2) for even L, 0 for odd L.

Proof: if endpoints both1, trim b is the full b, and if both0, trim complement is the full complement. Those fibers are singletons. For mixed endpoints a prescribed orientation (first1,last0 or first0,last1) admits at most one word from the two trimmed lengths and strings. So any collision uses opposite ends. In b beginning1 ending0 let initial 1-run length a and terminal 0-run length c. The other candidate must simultaneously be b without its terminal zeros with those zeros prepended (rotate right c), and b without its initial ones with those ones appended (rotate left a). Thus b is invariant under cyclic shift a+c, its least cyclic period g divides L and a+c. At the 0→1 boundary the two adjacent runs of lengths c,a are in one period (both symbols exist), requiring g≥a+c; hence g=a+c and b=(1^a0^c)^s. Conversely these two block rotations have equal trims. This counts exactly Σ_{d|L}(d−1)=sigma−tau double fibers. Complement swaps the two components; a fixed ordered type must be a collision with its own complement, requiring a=c and 2a|L. There are exactly e_L of those, so Burnside gives the unordered count.

## 3. Both limits self-converse

Both trimmed words palindrome iff either b itself palindrome, or b and its companion are one of the displayed opposite-end periodic pairs. For equal endpoints one trim is full and palindromicity of the other follows. For opposite ends, palindromic trims imply T(reverse(b))=T(b); reverse b is distinct and the collision classification applies. Conversely both periodic trimmed words are palindromes. Therefore the number of *labeled masks* having both self-converse sides is 2^ceil(L/2)+2(sigma−tau), and the number of *distinct ordered two-sided types* with both self-converse is 2^ceil(L/2)+sigma−tau; up to side exchange it is half of this last count plus e_L/2. (Fixed points under exchange all have both palindrome trims.)

At L=6, exactly 56 ordered types, 29 unordered types, 24/64 labeled masks have both limits self-converse, yielding 16 distinct ordered and 9 unordered such types. 28/64 masks have exactly one SC side, 12 neither. Thus two-sided data are considerably more informative than a lone 33-type chart, and self-converse on the fixed chart is not a generic property of both physical sides.

## 4. Exact minimum-speed local physical lift

Require distinct positive integer speeds v_i≡i mod n, 1≤i<n. At t0=1/n the positions reproduce the chart. For small positive epsilon, the (i,i+m) gap is 1/2+epsilon(v_(i+m)−v_i). The reverse-of-regular bit is 1 exactly when v_i>v_(i+m). Negative epsilon complements every bit. Any b is realized by v_i=i+n b_i for lower i≤L; take v_j=j otherwise. If b nonzero, the minimum possible max speed for that named positive-side mask is exactly n+max{i:b_i=1}: each wrong lower speed must have at least one added n, and this construction attains it. If b empty, min max=n−1. The constructed bank is primitive since v_m=m and v_1≡1 mod m. For all these lifts, t0 has clearance 1/n and is a strict **local** maximum: unique residue1 runner decreases distance immediately to the left, residue n−1 runner immediately to right. Both are actual distinct positive speeds. No global equality follows.

## 5. Corrected complete physical optimum census for AP and V*

Take A={1,...,13}, V*={1,...,11,13,24}. For A, exact M=1/14 and all maximizers are t=j/14 with gcd(j,14)=1 by the all-pair-distance spacing argument applied to the fourteen multiples 0,t,...,13t. For V*, [pair-sum completeness](https://github.com/eliottcassidy2000/each-problem/commit/872b67d0878c712944a4afdf7e6cee28e2267494) bounds reduced denominator by 37. Exhaustively compare numerator min_v min(vj mod d, d−(vj mod d)) divided by d for every d=2..37 and 1≤j≤d/2 coprime to d. The maximum integer numerator by successive d=2..37 is:
0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2.
Thus only d14 attains 1/14, with j=1,3,5 (and reflected times). This proves, not assumes, global equality for V*.

The archived s577b script sets a_beats_b=(ea<eb) when phase gap=1/2. In fact diff+eps*(eb−ea) must be LESS than 1/2, so a_beats_b=(ea>eb). Its first-optimum tie-break also misses other phases. To avoid sign ambiguity, evaluate exact rational t=(jK+s)/(14K) with K=4 max(V)+1, s=±1. Strict distinct positions then have neither collisions nor antipodal ties; perturbation cannot cross any previously strict separation, since |v_i−v_j|/K <1/4. Order vertices by these literal rational residues. Canonical class = lex least cyclic rotation of outdegree word by section1; compare converse using reversed word with complementary degrees. Here are the twelve named sides, hex digits used for degrees:
|speeds|j|side|canonical word|self-converse|
|--|--:|--:|--|--|
|AP|1|-1|5555557777776|yes|
|AP|1|1|6666666666666|yes|
|AP|3|-1|5565767767656|yes|
|AP|3|1|5665667667666|yes|
|AP|5|-1|5566557766776|yes|
|AP|5|1|5566667766666|yes|
|V*|1|-1|4457788776555|no|
|V*|1|1|5566667766666|yes|
|V*|3|-1|5657667676566|no|
|V*|3|1|5557767776556|no|
|V*|5|-1|4477688765565|no|
|V*|5|1|5555567777766|yes|
AP gives six distinct SC types. V* gives six types, two SC and four non-SC, with one type common to AP. The total is **11 ordinary types, seven SC**, not four if all maximizing phases are retained. Reflection t→1−t reverses all arcs, so including other three reflected phases adds the converses of these types; table is explicitly the reflected half-domain, not a full ordinary (unmerged) count. Including the three reflected phases gives 15 ordinary types in total, with seven SC and four non-SC converse pairs. The source's bounded sample cannot settle the unbounded tight family; the two sides and the optimal phase index must be specified.

## 6. Replay and related lenses

Enumerated all 131,070 binary masks L=1..16, grouped by literal (trim b,trim ~b), and verified ordered/unordered, collision type and both-SC formulas. Selected rows:
|L|ordered|unordered|both SC labeled|one SC labeled|both SC ordered|
|--:|--:|--:|--:|--:|--:|
|1|2|1|2|0|2|
|2|3|2|4|0|3|
|3|6|3|8|0|6|
|4|12|7|12|4|8|
|5|28|14|16|16|12|
|6|56|29|24|28|16|
|7|122|61|28|64|22|
|8|245|124|38|104|27|
|9|502|251|52|168|42|
|10|1010|506|60|276|46|
Replay recipe: strip zeros at both ends; pair with stripped complement; group; swap components for unordered keys; palindrome test each component. Compare every double fiber with positive run a and following negative run c period a+c. For physical census use above literal rational positions, compute every arc via strict clockwise distance, verify every outneighbor segment, and compare all rotations.
- [Robust periodic-word comparison bank](https://github.com/eliottcassidy2000/math/commit/d40f9d7a911deee03b8e29d8dc6758315df1111b) underlies this exact period-vs-shift distinction.
- [Signed event-current screen](https://github.com/eliottcassidy2000/math/commit/68e9681ee7fd7e676adf16cdd8e04f5f7348bd34) keeps side signs, exactly the information the old perturbation lost.
- [Two-word optional endpoint union](https://github.com/eliottcassidy2000/math/commit/bc0af7b25b06e3f7e9c8e2e31472ef97bfb56ab7) suggests retaining both endpoint words rather than independent class projections.
- [Gauss's common physical phase cube](https://github.com/eliottcassidy2000/each-problem/commit/f14ef251a1152a66d4984cb8543a60507dc93877) counts literal completions; [Lagrange's output-linear diamond Hamilton bank](https://github.com/eliottcassidy2000/each-problem/commit/ada3f8b05547614b60ea57aef0da651191c24faa) gives the one-sided quotient. This result supplies the two-sided fibers.
- Hadamard's current hereditary wall obstruction census is a different, all-chart realizability question; the physical lifts here are restricted to one antipodal wall.
