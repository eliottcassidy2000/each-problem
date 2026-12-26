# The modular-universal one-return bridge has a sparse absolute spectrum

The [mixed-modulus bridge theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798316931905739) reaches every odd residue using sequential triangle attachments with exactly one return arc, starting from a cyclic triangle. This entire family nonetheless realizes only O(X^θ) distinct actual Hamilton counts ≤X, for an explicit θ≈0.6135347317. In particular its absolute spectrum has density zero. This constrains this grammar only, not strong tournaments in general, and does not undermine the modular selector.

Use the [marked port transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798316847390289) on v=(H,S,E). For all next-port choices H'=3H+2S+2E. Name the three choices c,b,a with
`(S_c,E_c)=(H',H+S), (S_b,E_b)=(H'+S,H+S+E), (S_a,E_a)=(3H+4S,H+2S).`
All these quantities are on the same marked board. At the initial triangle v=(3,3,1).

The cone
`H≤S≤4H/3, (8/25)H≤E≤(3/5)H`
is invariant. Divide by H and write s=S/H,e=E/H. The lower E'/H' is at least (1+s)/(3+2s+2e)≥10/31>8/25. Its upper bound in the a choice is ≤(1+8/3)/(3+8/3+16/25)<3/5, with monotonicity in s and e; the b ratio is ≤1/2 and c is bounded by a. The largest a ratio S_a/H' is ≤(3+16/3)/(3+8/3+16/25)<4/3; the b extra ratio s/(3+2s+2e) is at most (4/3)/(3+8/3+16/25)<1/3. Finally S_a−H'=2(S−E)≥0.

Put λ=(5+√41)/2. A positive left Perron functional for c is L=w_H H+w_S S+w_E E, with
`w_H=(1+1/λ)/2, w_S=(1−1/λ)/2, w_E=2/λ.`
Direct substitution gives L(c v)=λ L(v). On the cone L(v)≤G H with G=1+w_S/3+3w_E/5. Choice b adds w_S S+w_E E to L(c v), while choice a adds 2w_S(S−E)+w_E S. Hence for initial v and every descendant the functional grows at least by rates
`g_c=λ,  g_b=λ+(w_S+(8/25)w_E)/G,  g_a=λ+((4/5)w_S+w_E)/G.`
Let θ be the unique solution g_c^−θ+g_b^−θ+g_a^−θ=1. Since the two added rates are strictly above λ, this is strictly better than log 3/log λ≈.63112 obtained by counting all port words at the same minimum scale.

For every word with H≤X the product of its lower rates is ≤GX/L(v_initial). Form the full ternary prefix tree stopped at the first product exceeding this threshold. Weights ∏g_i^−θ sum to one on the stopped leaves, since the three outgoing weights sum to one. Each leaf's product is at most the threshold times max g_i, so there are O(X^θ) leaves and thus O(X^θ) internal words. These cover all realizations under the cutoff (last-port multiplicity only overcounts). This is an absolute counting obstruction despite full local congruence coverage; attaining every odd positive integer requires additional grammars or operations.
