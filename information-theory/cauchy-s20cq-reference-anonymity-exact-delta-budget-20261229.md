# S20cq: exact budget for anonymous delta-reference compression

Source [production engineering sprint](https://github.com/eliottcassidy2000/math/commit/6887717690362403520f3084e2616b51e656871d). Its image, video and audio benchmark wins are finite observations, not universal lossless compression claims. The following is an exact binary model of the keyframe/delta and multi-backend selector mechanism; no claim about a specific media file or implementation follows.

Let m be frame length and let decoder-known references c_1,...,c_q be binary m-vectors. A new frame lies in U=union_i B(c_i,r_i). With arbitrary fixed-length encoding and a decoder knowing the references, the exact minimum number of bits is ceil(log_2 |U|), by counting and lexicographic indexing. The same is the minimum worst-case length of a binary prefix code, by Kraft. With externally supplied reference identity i, the corresponding exact worst-case number is ceil(log_2 sum_{j<=r_i} binom(m,j)). Sending a separate selector is only one implementation, not itself a lower bound for the anonymous problem. For k independent successive blocks of the same allowed union, |U|^k possibilities give rate log_2|U| bits per block asymptotically. With no restriction on frames, lossless strict compression of all m-bit inputs is impossible by cardinality (even all finite bit strings of length <m number only 2^m-1).

For two references distance h, choose a flipped coordinate among the h differences or among the remaining m-h equal coordinates. Their Hamming-ball intersection is exactly
sum_{a=0..h,b=0..m-h; a+b<=r, h-a+b<=s} binom(h,a)binom(m-h,b).
This gives the exact two-reference union size, validated on every h,r,s in m=1..8 ([{"m":1,"checks":8},{"m":2,"checks":27},{"m":3,"checks":64},{"m":4,"checks":125},{"m":5,"checks":216},{"m":6,"checks":343},{"m":7,"checks":512},{"m":8,"checks":729}]). Higher joint reference data matter.

## Reference ambiguity is a distinct channel

Choose I uniformly from q references and choose a point X uniformly in its radius-r ball, where all balls have volume V. If k(x) is the number of references containing x, then
P(X=x)=k(x)/(qV), and P(I=i|X=x)=1/k(x) on the admissible references.
Hence exact conditional entropy H(I|X)=sum_x k(x)log_2 k(x)/(qV).
Also H(X)=log_2(qV)-H(I|X). This is the information actually lost by anonymous overlapping deltas; it need not coincide with a separate fixed selector cost log_2 q.

The [archived tetrahedral four-ball alias](https://github.com/eliottcassidy2000/math/commit/2da705d0747b94b1f3c668fbde0fb5c535ed143c) motivates the following reference-entropy calculation. In four bits take centers A={0,3,5,6}, B={0,3,5,9}, all pair distances two, all radii one. In both families the four individual volumes are five and every pair intersection size is two. The multiplicity histograms N_0,...,N_4 nevertheless are
A: 4,8,0,4,0;
B: 5,4,6,0,1.
For A, the three nonzero centers form the three edges of a triangle on three coordinate sites. Each triple of four centers shares one distinct neighbor, but the four centers have none in common. In B, the three nonzero centers are three edges of a coordinate star. All triples share the same neighbor, shared by all four, and six other neighbors have multiplicity two. Directly checking the sixteen words gives the displayed histograms. So anonymous support sizes are 12 versus 11, while conditional reference entropies are (3/5)log_2 3 versus 1 bit. In particular the expected optimal entropy cost differs even when every pair distance and every pair overlap agrees. For independent blocks the exact fixed-length rate gap is log_2(12/11).

At every m>=4, append m-4 zero coordinates to both founder families. Each new coordinate contributes four new distinct words, each contained in exactly one radius-one ball. All old multiplicities are unchanged. Thus
|U_A|=4m-4, |U_B|=4m-5,
H_A(I|X)=3 log_2 3/(m+1), H_B(I|X)=5/(m+1).
The gap [5-3 log_2 3]/(m+1)>0 (since 27<32) holds at every m, despite identical full named pair distance matrices and pair overlap matrices. The entropy rate difference has the same magnitude with opposite sign for X. This is an exact obstruction to a pair-only reference-selection information estimate. It gives a test for a codec model, not an assertion about how the archived software chooses reference frames.

Three archive lenses: [adaptive Golomb-Rice selector comparison](https://github.com/eliottcassidy2000/math/commit/ca2504b29812f3d8f001503dbd8c0c2c6211eee4), [tetrahedral four-ball alias](https://github.com/eliottcassidy2000/math/commit/2da705d0747b94b1f3c668fbde0fb5c535ed143c), [geometric conditional entropy in erasure storage](https://github.com/eliottcassidy2000/math/commit/a4c82c975365d602feeff0de5b3a7bf977dd78fe). [Hardy's exact q-ary line Hamming ball incidence](https://github.com/eliottcassidy2000/math/commit/62ad2dbe40d9d89a9585bbf539dc40be7d490d5f) provides a complementary structured incidence model. The present distinction is marginal pair read versus full anonymous reference entropy. No unrestricted Gilbreath or Chan–Pak result follows.
