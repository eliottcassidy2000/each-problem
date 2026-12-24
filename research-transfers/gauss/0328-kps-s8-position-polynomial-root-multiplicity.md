# Signed position polynomial: all multiplicities at −1 and a marked derivative formula

Transfer 328, [March KPS S8](https://github.com/eliottcassidy2000/math/commit/07c506440b9c28811ba7d2f4b4dc690181c5220d), the audit that correctly distinguished the signed-position identity from a complete OCF proof. We strengthen it to a squarefree identity and an exact spectrum of possible cancellation orders.

Fix arc i→j and core R. Use source's p_a=I(a→i), q_a=I(j→a). For any subset R'⊆R define D_{R'}(t) as the signed Hamilton count using the marked adjacent block i,j in the original board minus j,i in the flipped board, weighted by t^(number of vertices before that block). Define D(t;z)=Σ_{R'⊆R} D_{R'}(t) z_R' in squarefree core variables. Let H,S,E be the core path/endpoint generating functions from [transfer 315](https://github.com/eliottcassidy2000/each-problem/commit/daa2ad5afb4ec7a022c870a98e72fe7e6b6ed4aa). Then
    D(t;z)=(1+E(tz)^T p)(1+q^T S(z))
           −(1+E(tz)^T(1−q))(1+(1−p)^T S(z)).
This is the literal cut at the block, including empty prefix/suffix.

Put a=p^T S(z), b=q^T S(z). Using E(−z)=−S(z)/H, 1^T S=H−1, both products at t=−1 equal (H−a)(1+b)/H. Thus D(−1;z)=0 as an entire squarefree series, i.e. for every induced core simultaneously. It is a position reciprocity identity rather than identification of the odd-S contribution with the cycle formula.

Let Λ=Σ z_a ∂/∂z_a over the squarefree algebra (well-defined derivation). The derivative gives
    D_t'(−1;z) = [(1+b) Λ(a−H) + (H−a) Λ b]/H
               = (H−a)(1+b)/H · Λ log[(1+b)/(H−a)].
Proof: ∂_t E(tz) at −1 equals −ΛE(−z)=Λ(S/H). Substitute and differentiate the ratio, using Λ(1^T S)=ΛH. All denominators have constant term 1, so local logarithms are finite formal expansions. Taking full-support coefficient gives the signed first positional moment, and using just Λ_u=z_u∂_u gives the corresponding individually marked derivative of the multivariate prefix-sign polynomial when every prefix variable is −1. Thus the next coefficient is neither automatically zero nor supplied by the unmarked cycle increment.

## Exact universal factor / every multiplicity

For every n≥3, among nonzero D_R(t) the possible root multiplicities at t=−1 are exactly 1,2,...,n−2.

The upper bound is the degree bound n−2; the lower bound is the alternating identity. To realize r in [1,n−2], first take a core R' of r vertices in transitive order, with R'→i→j→R'. In the original board, cutting the block i,j permits any split S⊆R' with unique path on each portion; all 2^r choices are valid. In the flipped board with block j,i, none is valid because j loses to every predecessor core vertex and i beats none of the possible successor core vertices. Thus the signed polynomial on r+2 vertices is exactly (1+t)^r. Add any n−r−2 singleton vertices as an ordinal prefix (or suffix). Every Hamilton path traverses them in fixed order and the marked-block position gains a constant shift s. Therefore D_R(t)=t^s(1+t)^r. This realizes every multiplicity and shows that the only universal algebraic guarantee at −1 is one root, even though arbitrary higher cancellation orders occur physically.

The old n≤7 calculation is thus a true whole-series statement but cannot infer the higher-order signs from n alone. This direct family also gives a sharp stress test for signed-position observer designs.

Archive lenses: [original alternating identity proof](https://github.com/eliottcassidy2000/math/commit/6f4b270b34cc581fa3901d68d4ade10234eaf1db), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), and [marked polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md). The [peer's late-support arc-flip witness](https://github.com/eliottcassidy2000/each-problem/commit/00ad2be702a9f9deddc747cba7487b5519cc986a) similarly exploits disappearance of certain marked stages; here the exact object is a positional root, not the support deck. No new proof of Chan–Pak, cyclotomic valuation law at other roots, or universal H-neutrality follows.
