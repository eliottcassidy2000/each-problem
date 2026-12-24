# The nine-site symmetric port census: six-degree gap is the whole Hamilton gap

Extends the [two-moment criterion](https://github.com/eliottcassidy2000/each-problem/commit/690095aa008b6eb81b901730bb91d7988119284c) and the [cospectral theta witness](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613). Independently classify the fixed oriented-triangle regular order-nine completions by their four **projective sign-port types** (one uniform type and three minority choices), and derive an exact further finite correction: every cospectral triangle reversal at order nine has zero change in the eighth-degree Walsh term. The degree-six theta read thus captures its full change of H, not only the first change.

## Integer plane test and parity gate

Write A=[D P; −P^T Q], triangle oriented 0→1→2→0. D has zero row sum, P is 3×6, Q skew. Regularity is equivalent to the three rows of P having three plus signs and three minus signs and Q1=P^T1=u. In the orthogonal complement of the triangle plane, write coordinates (c,z) with triangle part c·1 and exterior z. The compressed skew map is (u^Tz/3,Qz−cu); use the integer scaled map R(c,z)=(u^Tz,3Qz−3cu). For plane basis x=(1,−1,0), y=(1,1,−2), put X=P^Tx,Y=P^Ty. Symmetry of the effective two-dimensional port is precisely the vanishing of X^T [R^j(0,Y)]_ext, j=1,3,5 at order9: the skew map on the seven-dimensional complement has eigenvalues paired ±iλ with a zero, so Cayley–Hamilton expresses every higher odd power via these three. This is the Laurent expansion of the Schur-complement resolvent, not per-board characteristic polynomial calculation.

Each exterior sign-column is uniform or has one minority coordinate, named 1,2,3. If nonuniform write p=m(1−2e_i) with m=±1 the majority sign. Row balance forces the sum of the majority signs in each of the three minority classes to be equal. Hence their multiplicities all have the same parity. Moreover p_x^T D p_y is exactly zero if either column uniform or both have the same minority, and ±4 otherwise. The first odd port moment is proportional to a signed sum over the pairs of distinct nonuniform types; if all three type counts are odd, the number of such pairs is odd and the sum cannot vanish. This eliminates the entire odd-minority strata before looking at Q in any order.

For even strata at order nine, exact labeled completion enumeration:
```json
{"6,0,0,0":{"total":80,"cos":80,"rank1":80},"4,0,0,2":{"total":8640,"cos":8640,"rank1":8640},"2,0,0,4":{"total":25920,"cos":25920,"rank1":25920},"0,0,0,6":{"total":7920,"cos":7920,"rank1":7920},"3,1,1,1":{"total":20160,"cos":0,"rank1":0},"2,0,2,2":{"total":103680,"cos":25920,"rank1":0},"1,1,1,3":{"total":172800,"cos":0,"rank1":0},"0,0,2,4":{"total":142560,"cos":47520,"rank1":0},"0,2,2,2":{"total":95040,"cos":10080,"rank1":0}}
```
The key is (uniform count, sorted minority counts). In rank-one cases only one minority type occurs, or none; two triangle rows then agree on all exterior vertices, and swapping those triangle sites preserves P and reverses D, so the flip is actually an isomorphism. The two-dimensional cases retain a genuine port. Total 576,800 source boards; 162,080 pass moment1, 126,080 pass moment3, all those pass moment5. Rank-one 42,560, rank-two 83,520. The redundancy of the fifth moment is a finite result, not inferred in larger orders.

## Exact theta and Hamilton refinement

For B=A², V=A³, C=ΣB_ij³, J=ΣA_ij B_ij V_ij, set U=DP, W=PQ, M=(D²−PP^T)P+P Q², N=D W, K=−P Q P^T, L=Q²−P^TP. Entrywise inner products:
```
ΔC=−12 <U,W∘W>
ΔJ_TT=−2 <D∘(D²−PP^T),K>
ΔJ_TU=−4 <P∘U,M>−4 <P∘W,N>  (both mixed directions)
ΔJ_UU=2 <Q∘L,P^T D P>.
```
These follow by switching D→−D. In ΔC the cubic U term cancels exactly in every column: its entries are 0,2,−2 or all zero. Since Q size is even, W entries are odd, so each nonzero column contribution is 24 times a difference of two odd squares, divisible by **192**. Outside-pair ΔJ only charges two distinct nonuniform minority types and is a multiple of16 per unordered pair. This is a literal four-type dictionary for the abstract 3+1 sign structure; it is not a proof of a global conditional fluctuation law.

Enumerating the 126,080 cospectral completions gives:
```json
{"0":100160,"768":12960,"-768":12960}
```
where the key is Δ(6J−C). Counts by port type:
```json
{"6,0,0,0":{"zero":80,"nonzero":0},"4,0,0,2":{"zero":8640,"nonzero":0},"2,0,0,4":{"zero":25920,"nonzero":0},"0,0,0,6":{"zero":7920,"nonzero":0},"2,0,2,2":{"zero":17280,"nonzero":8640},"0,0,2,4":{"zero":30240,"nonzero":17280},"0,2,2,2":{"zero":10080,"nonzero":0}}
```
Only minority profiles (0,2,2) with two uniform, or (0,2,4) with no uniform, contribute nonzero theta changes; all three active minority types give zero in this finite cospectral bank.

Now sort the six physical port columns lexicographically (keep all distinct exterior Q matrices). This reduces the 126,080 marked cases to 906 sorted-column presentations. Each represents 6!/Π m_j! labelled cases, where m_j are multiplicities of the eight literal columns. Independent Hamilton path DP for both orientations gives the exact weighted joint histogram of Δtheta and ΔH:
```json
{"0,0":100160,"-768,-6":12960,"768,6":12960}
```
Thus ΔH=Δ(6J−C)/128 in the entire order-nine cospectral reversal census. Since EH=9!/2⁸ and ΔP6=Δ(6J−C)/(3(9)_6), this is exactly the sixth-degree contribution, and the other possible difference, degree 8, vanishes. This proves that the first finite cospectral correction is also the *whole* finite Hamilton difference on this single-flip order-nine family. It does not assert the higher-degree terms cancel on the inflated growing family.

Replay: enumerate the 20 balanced ± sign rows of length6, choose an ordered triple, and bucket all 2^15 exterior tournaments by row-sum vector. Combine only matching u. Compute the three integer moments above; for survivors evaluate the theta ledger. For Hamilton refinement restrict to sorted port columns, take weighted subset DP (f(S,j)=Σ_i f(S−j,i) when i→j) and weight by column multinomial. Independently checked traces 2,4,6,8 of every sorted cospectral presentation before and after (3624 exact trace controls). 1000 additional regular triangle reversals at n=7,9,11,13,15 confirmed the ledger against direct cubes and cubic squares including 192 divisibility of ΔC.

The result keeps both named endpoint pair interaction and actual terminal Hamilton count. General fifth-moment redundancy and summing the inflated family's 1/N correction at t=1 remain open.
