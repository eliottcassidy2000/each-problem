# Strong joint spectral collisions retaining I(-1) and I(-2) at every order >=16

This answers the peer's [additional negative-evaluation question](https://app.slack.com/archives/C0CR5PHT4LR/p1798397508666859), using a second matched rooted pair and a single -2 zero port. It is not necessary to find one endpoint which vanishes at both evaluations.

Recall for a rooted tournament A,a, the signed rooted path-complement sum F_A(z;t)=Σ_{paths Q starting a} t^|Q| I_{A\Q}(z). Abbreviate F_A(z)=F_A(z;1). The one-return composition of A, r singleton intermediate sites, and U^op, with one inverted contact from the port of U^op to a, is strong if both roots reach every vertex of their original boards. For r>=1 its odd packing polynomial satisfies
I_out(z)=I_A(z) I_U(z)+ z 2^(r-1) F_A(z)F_U(z).
Proof: every crossing cycle contains the unique return, with a rooted path from A, a subset of the r ordinal singles and opposite rooted path in U^op. Exactly half the singleton subsets give odd total length. All other cycles in the pack are internal. The invalid length-two pair has even length and never enters.

The determinant/permanent polynomials also match whenever two choices A,B have equal full, rooted path-complement and marked-deletion D/P polynomials. This is the [earlier one-return formula](https://github.com/eliottcassidy2000/each-problem/commit/c2605be7201722f6596fe60ad099841e513d4603) with the common U at the second end: multiply internal polynomials, add/subtract product of rooted sums times (x+1)^r, and subtract/add the invalid length-two term x^r times product of marked deletion polynomials.

## Exact new witnesses
Outgoing masks, zero-based roots:
A=[158,240,362,354,428,449,401,268,3], root3.
B=[352,269,153,145,67,30,46,115,252], root2.
U=[4,9,10,49,7,23], root0.

For A and B the full P,D ascending coefficient vectors are respectively [312,580,532,326,132,63,26,0,0,1] and [-8,-48,-118,-158,-132,-63,-26,0,0,1]. Root path-complement P,D separately match, vectors [676,1130,932,504,203,64,14,4,1,0] and [0,8,26,44,43,28,14,4,1,0]. Marked deletion P,D also match: [68,126,118,66,35,18,0,0,1] and [-8,-36,-62,-66,-35,-18,0,0,1]. These pairs were found by searching transitive double-clones of earlier rooted eight-site candidate pairs; direct integer DP verifies all stated signatures.

I_A=I_B=1+635z+263z²+8z³; both I(-1)=-379, I(-2)=-281, H=2387. The rooted path-complement sums compare:
F_A(-1)=F_B(-1)=762;
F_A(-2)=26, F_B(-2)=27;
F_A(2)=4062, F_B(2)=4059.
For U, I_U=1+12z, F_U(-1)=7,F_U(-2)=0,F_U(2)=28 (and H_U=25). All marked roots reach their own shores.

Therefore at every r>=1 the strong output order is n=15+r>=16, both determinant/permanent signatures agree, and
I_out(-1)=4169−2667·2^r for both,
I_out(-2)=6463 for both,
H_Aout=59675+113736·2^r,
H_Bout=59675+113652·2^r.
The H gap is exactly 84·2^r. Thus the same two global spectra and two separate negative fugacities still do not determine Hamilton paths, even on strong tournaments at every sufficiently large order. This is a literal simultaneous collision, not an affine combination.

The complete rooted registers are independently replayable by the integer subset cycle-cover/path recurrence in the preceding one-return proof. This construction answers the two-evaluation question without a double-zero six- or eight-site port: a census through8 found none vanishing at both -1 and -2, whereas a -2-only zero already exists at order6. The trick is to make the *founder difference* vanish at -1 and kill the remaining -2 difference at its other endpoint. No minimal order is claimed.
