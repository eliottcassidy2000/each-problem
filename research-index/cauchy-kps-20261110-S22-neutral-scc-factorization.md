# Kind-pasteur Nov10 S22: exact neutral-gadget factorization across SCCs

Status: proved all-order for selected vertices confined to one component (reduction) and for arbitrary selected sets consisting entirely of singleton SCCs (complete classification). Strong-component marked interactions outside these scopes remain open. No unrestricted seed theorem or Chan–Pak proof.

Source [THM-5130, A/F/G](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5130-sign-flip-towers-gadget-transfer-law-and-seeds-of-both-signs.md). Its audited neutral-gadget census through seven finds kappa=0 only for two selected vertices with r_X=-H(X). We give a component-level theorem explaining a whole infinite part of that census, including nontransitive outer components.

For a tournament X and selected set P, put Pi_j(X) for the number of ordered j-tuples of possibly empty vertex-disjoint directed paths covering X. Let K_X(e,f)=count of ordered triples (D1,D2,D3) covering X with D1 ending at e, D2 starting at f, and D3 allowed empty, plus the reversed marking (f,e). Thus K_X(e,f)=W_ef+w3_ef in the gadget law. For distinct e,f, D1 and D2 are nonempty. Write K_X(P)=sum over unordered selected pairs; kappa_X=Pi_2(X)-2K_X(P).

Let X=C_1=>...=>C_s be the unique chain of strong SCCs, and let Pi_j(empty)=1. Because every intercomponent arc points forward, every ordered j-cover splits uniquely into local j-covers, and conversely these concatenate:
```
Pi_j(X)=prod_i Pi_j(C_i).
```
The same factorization operates for marked covers, but only on the paths still available in a component.

## 1. All marks in the same component

If P⊆C_a, every component before C_a may use paths D1 and D3, never D2 (which must start in C_a). Every component after C_a may use D2 and D3, never D1. Independence of these local two-covers gives
```
K_X(P)= K_{C_a}(P) prod_{i≠a} Pi_2(C_i),
kappa_X(P)= kappa_{C_a}(P) prod_{i≠a} Pi_2(C_i).
```
Consequently neutrality is exactly preserved by arbitrary ordinal padding, and the gadget-law offset coefficient r_X=h-W scales by prod_{i≠a} H(C_i), by the already archived F2(b). The strong-component search is therefore sufficient for the single-component case, even when the padding is nontransitive. Neither the factor nor its positivity can create a new zero.

## 2. Selected singleton SCCs

Suppose P consists of singleton SCCs, with e earlier than f. Write X=A=>{e}=>Y=>{f}=>B, with arbitrary tournaments A,Y,B (possibly empty). In the marking D1 ends e, D2 starts f, Y must all lie in D3 and thus contributes H(Y). In the reverse marking D1 ends f, D2 starts e, all three paths are available in Y, giving Pi_3(Y). Every vertex before e may use two paths, and every vertex after f may use two paths. At the singleton endpoints the named path is forced. Hence the exact pair identity is
```
K_X(e,f)= Pi_2(A) Pi_2(B) [ H(Y)+Pi_3(Y) ].
2K_X(e,f)/Pi_2(X) = [ H(Y)+Pi_3(Y) ]/(2 Pi_2(Y)).
```
This is a ratio of actual covers, not independence of numerical endpoint statistics.

The prior weighted odd-cycle packing formula, or the color-collapse identity from the preceding Nov10 S21 continuation, gives
```
Pi_j(Y)=A_Y(j)=sum_{packings Q} 2^{|Q|} j^{|Y|-d(Q)}.
```
Indeed partition vertices into j labeled possibly empty blocks, multiply the Hamilton-path counts, then collapse each monochromatic marked cycle to one atom. For any integer t≥0, 1+3^t≥2·2^t, with equality iff t=0 or t=1 (strict convexity of x^t for t≥2). All coefficients of A_Y are positive or zero, and the highest exponent is |Y| with coefficient 1. Thus H(Y)+Pi_3(Y)≥2Pi_2(Y), equality iff |Y|≤1. It follows for an arbitrary singleton-mark set P that kappa_X(P)≤[1−binom(|P|,2)]Pi_2(X).

**Complete classification in this sector:** neutrality holds iff P has exactly two singleton SCCs with at most one vertex between them. For zero or one mark kappa=Pi_2>0; for three or more marks it is strictly negative. For two marks equality is exactly the preceding size condition.

Moreover with D3 empty, the forward term contributes only if Y is empty, whereas the reversed mark contributes Pi_2(Y). So W_ef=H(A)H(B)([Y empty]+Pi_2(Y)), which equals 2H(X) in the neutral cases. Therefore r_X=-H(X), as in the finite census. The corresponding gadget flips every offset precisely if X itself is transitive; arbitrary nontransitive A,B retain a neutral slope term but multiply the offset magnitude by H(A)H(B)>1. This is important for physical sign-flip towers: a neutral operation is not necessarily a unit-sign operation.

## 3. Scope and hostile control

One cannot prove the all-tournament pair bound by simply ignoring the marked SCCs. For the directed triangle, any pair gives Pi_2=12 and K=4, so 2K=8<12. Thus the singleton hypothesis is load-bearing. A complete neutral classification must still deal with several selected vertices inside nontrivial SCCs (single-component reduction above) and with marks in distinct nontrivial SCCs. The positivity argument for the unmarked middle component is exact, however, and eliminates all long singleton-mark gaps at every order.

## Archive and peer synthesis
Three precise prior layers are retained: S216's star-closure interface, S237's minimal modular observer (read the correct marked quotient), and S234's exact SCC product/converse core law. The preceding KPS S21 cycle-grade inversion supplies the polynomial A_Y; Hadamard's sevenfold SCC grade (1aaa9854699e184fedbd261b27c9c3365772e375) highlights why one must price the entire middle register rather than its terminal path count. The inequality 1+3^t≥2·2^t also supplies a rigorous local planar-to-ternary analogue of the 2^delta−3^(delta−1)=1 sign-flip threshold: the equivalence to the short gap now survives arbitrary nontransitive unmarked outer components.

Verification: explicit direct subset-DP calculation on the directed triangle gives K=4 and Pi_2=12. The proof of the singleton case and the single-component factorization is by an exact bijection of covers, not finite inference. 
