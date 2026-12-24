# S329: square-sum parity memory has an exact escort-tensor law

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/SQUARE_SUM_SWITCH.md . This is the exact 25-fold fixed-port template, not all square-sum Hamilton paths.

At depth d let m_d(s) count generated paths of parity signature s. Normalize p_d(s)=m_d(s)/sum m_d. Start at the five parity signatures of the 35-vertex base, m_0=(1,1,1,2,8). The source proves that twelve paired offset blocks require equal input parity, that just the central block and three named pairs are visible, and that all nine other pairs are hidden. For each output signature indexed by independent s0,s3,s5,s8, its count is
m_{d+1}(s0,s3,s5,s8)=m_d(s0)m_d(s3)^2m_d(s5)^2m_d(s8)^2 (sum_s m_d(s)^2)^9.
These four named input signatures are reconstructible from the output, as they occupy disjoint marked offsets.

Define the escort probability E_b(p)(s)=p(s)^b/sum p(s)^b for b>0. Then
p_{d+1}=p_d ⊗ E_2(p_d) ⊗ E_2(p_d) ⊗ E_2(p_d).
Escort of a tensor product is the tensor product of the escorts, and E_a E_b=E_(ab). Induction yields the exact product:
p_d = tensor over k=0..d of E_(2^k)(p_0), with multiplicity binom(d,k)3^k.
The total number of visible factors is 4^d, but the 25^d physical leaf blocks form a very different information bank. For every real Rényi order alpha>0 (including Shannon at alpha=1, and min-entropy at infinity),
H_alpha(p_d) = sum_(k=0)^d binom(d,k)3^k H_alpha(E_(2^k)(p_0)).
The raw moment recurrence is M_s(d+1)=M_s(d) M_(2s)(d)^3 M_2(d)^(9s), where M_s=sum m^s. This proves every finite-depth value, without enumerating the exponentially many signatures.

## Asymptotic singularity: every fixed positive order sees a quasipolynomial entropy
For the actual seed the unique largest probability is 8/13 and the next is 2/13, ratio 1/4. For fixed alpha>0 there exist positive c,C,a,A such that
c exp(-A 2^k) <= H_alpha(E_(2^k)(p_0)) <= C exp(-a 2^k).
Indeed the mass outside the unique mode is Theta(4^(-2^k)); for alpha<1 the entropy is Theta((4^(-2^k))^alpha), for alpha>1 and infinity it is Theta(4^(-2^k)), and at Shannon order it is Theta(2^k 4^(-2^k)). Absorb the extra polynomial factor in the exponent constants. Thus
log H_alpha(p_d) = (log d log log d)/log 2 + O_alpha(log d)
as d→infinity. For the lower bound keep k=floor(log2 log d); binom(d,k)>= (d/k)^k and 2^k<=log d, giving the stated leading term minus O(log d) (k log k=o(log d)). For the upper bound use binom(d,k)3^k <= (3d)^k. Up to k=ceil(log2 log d)+C0 the sum is bounded by a geometric sum of powers of 3d. Beyond that point the ratio of consecutive upper bounds is 3d exp(-a 2^k)<=1/2 for fixed sufficiently large C0, so the remaining terms are no larger in logarithmic scale. This proves the asymptotic.

In particular H_alpha/4^d→0, despite the support being exactly 5^(4^d), whose zero-order entropy is 4^d log5. In contrast if the initial maximal multiplicity is attained at t>=2 signatures, then the escort tends to uniform on those t signatures and H_alpha/4^d→log t. This follows directly by writing the sum divided by 4^d as a Bin(d,3/4) expectation and using bounded convergence. The formula thus diagnoses a unique-mode/balanced-mode transition, not merely a growing support.

## Cross-links and scope
- opus:2026-04-04:S7 https://github.com/eliottcassidy2000/math/commit/952b467b6dfb39b6ba2fb0a880938ec2fedd27be
- mac-mini:2026-07-02:S8 https://github.com/eliottcassidy2000/math/commit/2fedadd9375d624fd460134191546860d71f0d8e
- mac-mini:2026-07-14:S103 https://github.com/eliottcassidy2000/math/commit/9a33674b10e73f9b3f8dcaa68dce91c0ba8424bc
Peer Shannon's recipe multiplicity law https://github.com/eliottcassidy2000/each-problem/commit/7f86f5d103c2a9c32cf99bfe9b5ca5b23dfcabc4 emphasizes why an average number of recipes need not show occupancy. Here even the exact support and count hide a rapidly polarized distribution; the hidden nine pairs amplify count while the visible four signatures obey the escort tensor. Euler's cubic/metallic comparison https://github.com/eliottcassidy2000/each-problem/commit/70dd0eadc2edec33cd45b25a5e01781d10850518 measures a different memory tariff, not a claimed equality. These conclusions concern the recursive template at its sparse output sizes; they do not establish a Hamilton path at every size or solve Chan–Pak.
