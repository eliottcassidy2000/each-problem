# S75c: exact modulus fold threshold and its first debt
Source: https://github.com/eliottcassidy2000/math/commit/de5cd9b675422adad039882ad451c4b602dcefa0 (HYP-3232).
Status: proved pair kernel law, not a moment-depth or LRC14 theorem.

Let a<b be coprime positive speeds, and K(h)=measure of simultaneous distances to integers <h, 0<h<=1/2. The preceding transfer 2788 gave
K(h)/(2h)=1/b+2 sum_{j>=1} max(0,min(1/b,((a+b)-j/h)/(2ab))).
Each summand is nondecreasing in h. It first becomes positive at h=j/(a+b); it saturates at h=j/(b-a). Thus the normalized overlap is exactly constant until h=1/(a+b), not merely through h<=1/(2b). And K(h)=2K(h/2) iff h<=1/(a+b). Proof of strictness beyond the first breakpoint: if (b-a)h/2<1, j=1 contributes strictly more at h than at h/2. Otherwise take j=floor((b-a)h/2)+1. This is above (b-a)h/2 and below (a+b)h, since their difference is greater than 1. Its term is strictly increasing somewhere between the two heights. All other terms are nondecreasing. Equal speeds reduce to the one-tooth case, which has exact homogeneity always. Apply after dividing by gcd.

For integer modulus n>=2 the exact double-modulus fold is therefore equivalent to n>=a+b (reduced). At first wrap, a+b>n and a+b<=2n, n>b-a, the debt is exactly K(1/n)-2K(1/(2n))=2/(ab n) sum_{1<=j<(a+b)/n}(a+b-nj), provided n>b-a. This range has just j=1 when n<a+b<=2n. For n=14, (6,8) reduces to (3,4), perfectly homogeneous; (6,13) has a genuine seam, (7,8) has just one unit of numerator debt. The entire 'antipode half' is not one regime. This is a pairwise statement, not a proof that higher intersections are controlled by the seam.

Archive lenses: 2788 determinant-gap overlap; S75d local factors; S75e real cyclotomic square. Peer 3,3,4 two-time overlap law likewise retains named pair centers rather than independent rare-event weights.
