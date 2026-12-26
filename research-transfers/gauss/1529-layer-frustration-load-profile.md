# Transfer 1529 — Exact layer frustration symmetry and tile-load profile

Source: https://github.com/eliottcassidy2000/math/commit/b8ba82b1602f337a6cfd56c48efa729369de141d (Opus April4 S19). It asks for the proof of F_new-new=F_new-old and claims a corner threshold. Use transitive base order 0..n−1 with nonconsecutive flip tiles (i,j). Let c_{ef} be the mixed quadratic coefficient at the all-forward base. Same-start and same-end interactions give w(d)=2^(d−1)+1[d=1] in absolute value, d the difference of their other endpoints. Transfer1530 proves this and that every disjoint or opposite-end pair is nonnegative, so these are exactly the negative terms.

At vertex n−1, new tiles have lower endpoint 0..n−3, r=n−2 total. Thus
    F_nn = Σ_{d=1}^{r−1}(r−d)w(d)
         = (2^r−r−1)+(r−1)=2^r−2.
New-old negative pairs share the lower endpoint, with one new tile and an old upper vertex. For each gap d between upper endpoints, there are r−d possible lower endpoints, exactly the same histogram. Hence F_no=F_nn. Summing from n3 with zero frustration:
    F(n)=2^n−4(n−1).
This proves the archived formula and its specific layer symmetry; no phenomenological assumption.

The full named load of tile (i,j), s=j−i≥2, follows from cumulative W(t)=Σ_{d=1}^t w(d), equal to 2^t if t≥1 and 0 if t=0. Same-start alternatives to its left/right and same-end alternatives give
    L(i,j)=2W(s−2)+W(i)+W(n−1−j).
Its excitation coefficient is 2^(s−1), so rho=L/2^(s−1). At apex i=0,j=n−1,n≥4, L=2^(n−2) and rho=1 exactly. At n3 apex alone has L=0, rho=0. For skip-two corner i=0 or j=n−1 and n≥4, rho=2^(n−4) (not the archive's 2^(n−3) in this normalization); e.g. n4 single same-end interaction of size2 divided by linear2 gives1. At arbitrary skip2, rho=[W(i)+W(n−3−i)]/2. This formula distinguishes the location rather than only skip. It is a second-order coefficient ratio, not a sufficient condition for total gradient sign in an arbitrary tilted board; higher order terms may change the gradient.

Exact complete pair-census sums (n,negative absolute sum,positive sum) through n10:
[[4,4,0],[5,16,16],[6,44,136],[7,104,720],[8,228,3072],[9,480,11616],[10,988,40776]]
The positive total is handled in transfer1530. Negative sum agrees with the closed form in every row.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cf5cd65962458ad1840225483b2dcbd4b29dba96 — codex-2026-06-21-S75: add one-far endpoint period certificate
- https://github.com/eliottcassidy2000/math/commit/226372b784c4ff8a9807142835ea036ed7ae36ba — mac-mini-2026-06-30-S62: independent CONFIRMATION + extension of klein-S48 (HYP-3750 tight classification) & klein-S49 (HYP-3753 patch-tuning unification). Converged independently, ceded priority. CONFIRMED: diff-closed tight=dilated APs; the two-healing-modes unification (GW=skip n-2 patch 2(n-2)=DOUBLE->floor 1/n iff n=2 mod6; construction=skip n-1 patch lcm(n-1,n)=LCM->covering-min n/Phi6); non-diff-closed = GW-type + cross-type multi-swaps. EXTENDED: single-swap census n=5..16 (sporadics only n=5,6,8,14), GW-doubling family n=5..26 (tight at 8,14,20,26) -- both confirm n=2 mod6. HYP-3760 (independent cross-check). FLAGGED HYP-3750 collision (klein-S48 reused my S61 band-prime number). No canon overridden.
- https://github.com/eliottcassidy2000/math/commit/5e49d9162dbe31cdde77f89e7192572a094316d7 — opus-2026-03-22-S208: session close — Steiner triple systems, STS-H_max fails at n=9
The endpoint period, two-healing modes and failed Steiner extremum distinguish a proved finite structural law from a pattern about global maximum. The new-old/new-new equality here is a literal gap-histogram bijection.
