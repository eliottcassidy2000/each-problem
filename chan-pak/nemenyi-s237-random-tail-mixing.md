# Quantitative random tail mixing and sharp dyadic universal paired-word cost (S237)

Source [THM-5091 arithmetic state proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/arithmetic_states/PROOF.md) gives exact 2M² reachable MSB-first states (r,z)=(m mod2M,Q(m)/2 mod M). Here prove quantitative uniform mixing of the *full* state under fair input bits, and optimal length of a particular universal dyadic phase-pair mechanism. This is a modular distribution theorem, not absolute count coverage.

Transition 0:(r,z)->(2r,z), transition1:(r,z)->(2r+1,z+ceil(r/2)). Moduli 2M,M implicit. Every target has exactly two incoming state/bit possibilities (last bit determined by target r, two choices for predecessor r determine z uniquely). Hence uniform on 2M² is stationary.

## Universal coupled words

Write 2M=2^k u, u odd. Pick b>=2 with 2^b=1 mod u (if u=1 use b=2). Set L=b+2k, word W=0^k 1^b 0^k, word V=0^L. For every starting state, they produce identical final r and differ in final z by the unit c=2^(b-1)-1 mod M. Indeed W as integer and its reversal are both 2^k(2^b-1), divisible by 2M. Concatenation Q(2^L m+w)=Q(m)+Q(w)+m rev_L(w)+(m mod2)first_L(w) (inherited pair formula of S231). First bit zero; cross contribution hence multiple2M. Q(W)=2^b-2, Q(V)=0. Unit property by parity of c and c=-1/2 mod u. This proves a same-length, same-final-r phase shift independent of input, stronger than a pumping argument from a fixed initial state.

## Exact dyadic minimum

At M=2^(k-1), k>=2, the minimum length of two distinct words giving identical final r for every initial state and a constant *unit* difference of final z is **2k+1**. Necessity: identical final r requires the last k bits of the padded words to agree (when L<k this forces equality). Independence of q difference from initial m requires
m Δrev+(m mod2)Δfirst=0 mod2M for all m. Taking m=2 gives Δrev=0 mod M, implying identical first bits (M even); then m=1 gives Δrev=0 mod2M. Thus first k bits agree too. If L<=2k the two end regions cover whole word, forcing equality. Sufficiency at L=2k+1: both words have precisely one common 1 in position k-1 (zero-based from left), all other bits zero except the second word has an additional 1 at position k. They share first/last k bits, so identical r and independent q shift, and the added adjacent pair contributes exactly Q=2, q=1. Sharp for this universal same-r mechanism; not a lower bound on arbitrary modular mixing times.

## Fourier contraction

For a state distribution let mu_v(r)=sum_z p(r,z) exp(2pi i v z/M), v=0..M-1. Under every deterministic bit word, z increment depends on initial r only, so Fourier mode v evolves as a weighted transport on r. For the average over the 2^L equally likely words, the two specified words land at identical r but have phase ratio exp(2pi i v c/M); grouping that pair before triangle inequality gives operator l1 norm at most
eta_v=1-2^(1-L)(1-|cos(pi v c/M)|)
on mu_v. For v nonzero this is <1 because c is a unit. The remaining incomplete block is nonexpansive. Thus ||mu_v after N||_1 <= eta_v^floor(N/L), for any initial state distribution (initial norm <=1). The zero mode r evolves by r_N=2^N r_0+W_N mod2M, W_N uniform on integers 0..2^N-1, so its total variation distance to uniform <=M/2^N. By Fourier inversion and triangle inequality,
TV(full state after N, uniform) <= M/2^N + (1/2)sum_(v=1)^(M-1) eta_v^floor(N/L).
In particular every nonzero mode decays exponentially, with explicit rate universally computable from M. Any output function, including a vector of synchronized seed residues, converges to its pushforward of this uniform state law with no worse TV error. It is not necessarily uniform on the joint output image if the two parity cosets overlap; the theorem preserves that multiplicity.

Exact controls: for each M=2..40, every one of its 2M² initial states, simulate the two general words directly under the digit transitions, verify identical final r and fixed unit z shift. 44,278 checks, zero discrepancies. Dyadic shorter mechanism proved analytically above.

Historical roots: S237 minimal memory, S231 complement-reversal concatenation, S217 marked pair energy. Cauchy's full prime-power phase bank and KPS's golden boundary law are complementary: this proof measures actual joint random-bit convergence and pays for the shared suffix state. No claim that random residue equidistribution settles integer attainability.
