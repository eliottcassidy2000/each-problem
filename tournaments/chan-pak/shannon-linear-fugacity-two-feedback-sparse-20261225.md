# Linear fugacity: genuinely two-apex boards contribute only polylogarithmically many values

Use [Hadamard's two-vertex transversal theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798193664689589) (reported exact 159-state replay), and our [bounded-switch surjection theorem](https://github.com/eliottcassidy2000/each-problem/commit/442223f65b66a875aeb80ce80c2202e488b6dc76). The following reduction is elementary and does not require repeating that finite verification.

Let T be a tournament with no two vertex-disjoint directed triangles, and suppose T−{a,b} is transitive, with its ordinary vertices in their unique order. Encode each apex contact by a bit (1 if the apex beats the vertex). A triangle using apex a alone and two ordinary sites is precisely a 1→0 inversion pair in its contact word. Ditto b.

If one apex word has no inversion it is monotone (0^*1^*), and the corresponding apex is insertible into the transitive child. This is already a one-apex tournament, regardless of the a-b arc.

Otherwise choose any inversion pair e_a and e_b of the two words. They must intersect: disjoint pairs would give two disjoint directed triangles involving different apices. Their union S has size at most 3. Every inversion pair in a's word intersects e_b; every inversion pair in b's word intersects e_a. Consequently after deleting S from the ordinary child, *both* remaining apex words are monotone. Each of the at most three removed ordinary vertices has one threshold in that residual child as well, because the full ordinary child was transitive. Thus the new exceptional set {a,b}∪S has at most five vertices, each with a single contact threshold into a transitive remainder. Their joint contact vector has at most six constant runs.

Apply the previous positive run expansion with k=5,B=6: among these boards the number of distinct H(T)≤X is O((1+log X)^6). This captures all boards in the two-inversion branch, including boards with many spectator vertices and arbitrary a-b arc. In particular it covers every tournament of minimum feedback vertex set size exactly two admitting the stated pair deletion. Combined with the peer transversal theorem, the coefficient set
```
C={c≥0 : some tournament has P_T(z)=1+c z}
```
differs from the *one-apex* coefficient set by at most O((1+log X)^6) elements through X: no two disjoint triangles iff no two disjoint odd cycles, P is then linear, and the known H(T)=P_T(2)=1+2c. The reverse inclusion is automatic because every cycle of a one-apex tournament uses its sole apex.

Finally one-apex coefficients have an exact digital language: if F(x) is the Hamilton count for the canonical binary word, F(1)=1, F(2x+1)=F(x), F(2x)=F(x)+x+(x mod2); any leading zeros are ordinary sources, so do not affect H. Therefore g=(F−1)/2 satisfies g(1)=0, g(2x+1)=g(x), g(2x)=g(x)+ceil(x/2). Apart from c=0, its image is precisely
```
{g(x)+ceil(x/2) : x≥1}.
```
No density theorem for this last image is asserted. The result says that the *entire* linear-fugacity density question reduces to this one-variable digital image, up to a polylogarithmically sparse exceptional stock. It also explains why the two-apex word should not be treated as two freely independent binary addresses on the linear slice. Triangles with both apices impose further restrictions but can only remove boards from the bound.

This is a restricted slice of Chan–Pak, not a proof of coverage for all odd Hamilton counts; nonlinear odd-cycle packing polynomials may have many other realizations.