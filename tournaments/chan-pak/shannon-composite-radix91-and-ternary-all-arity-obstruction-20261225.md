# Composite base 91 paired seam selector, and the ternary obstruction for every shore arity

The [Hadamard middle-seam simplification](https://app.slack.com/archives/C0CR5PHT4LR/p1798194410592899) removes the need for equal nuisance fields. His [13-prime CRT schedule](https://app.slack.com/archives/C0CR5PHT4LR/p1798194451581939) did not include 7 or 13, and the [all-prime long-clock construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798194539125689) trades width for existence. Here a single compact *composite* radix uses both 7 and 13 simultaneously, even though its one-shore digit stock is incomplete.

Take the 7-old-vertex tournament with row masks
```
(50,112,107,99,12,80,17).
```
Subset DP gives h=91, W_2=1268, root-start weights
```
U_i=(137,154,315,256,101,113,101).
```
The contact mask b gives U=sum of U_i over its root-out sites. Let S be those subset sums modulo 91. It has 65 elements (not all 91), both projections mod7 and mod13 are full. W=1268 is a unit mod 91. Let T=W+S mod91; the finite initial product bank contains all 91 residues: for each r choose a,b∈T\{0} with ab=r and for each p∈{7,13} at least one of a,b is a unit mod p. For r=0 use a=39,b=28. This is a finite certificate with 128 subsets and 65² product checks.

Place an initial singleton beating-relation bit 1, then r≥2 copies of this 7-site block with independently chosen contact masks. Use another such word, reversed and conversed including the root contact, on the right. All old inter-block arcs are ordinal; end singleton contacts ensure strongness. Let P_i=h^i be the left old path count, U_i'=W U_(i−1)'+h^(i−1) u_i, U_0'=1. On the other side V has the same recursion. The middle seam gives
```
H_outer=D_L h_R+h_L D_R+U_L V_R+L_L R_R+h_L L_R+R_L h_R.
```
Since h_L=h_R=h^r and L_L,R_R each divisible by h^(r−1), r≥2 gives H_outer≡U_L V_R mod91^r. The full gluing law in stock order (h,W,U,V,D,L,R) is
```
h'=h_A h_B; W'=W_A W_B;
U'=W_B U_A+h_A U_B; V'=h_B V_A+W_A V_B;
D'=h_B D_A+h_A D_B+U_A V_B+L_A R_B;
L'=h_A L_B; R'=R_A h_B.
```

### Digit proof including nonunits
The outermost digit pair determines U_L,V_R mod91 up to the common unit W^(r−1). Choose them using the finite product bank so neither is zero mod91 and at each prime at least one factor is a unit. This reaches every target low digit. At digit i≥2 changes in the product enter at valuation h^(i−1) with linear residue aS+bS multiplied by a common unit, where a,b are the two fixed outer residues (possibly interchanged). The quadratic cross change is divisible by h^i. We claim aS+bS=Z/91 for any such outer pair:
- both units: two sets of size65>91/2;
- one unit, one nonunit: the latter image is the entire nonzero proper ideal because S projects fully to each prime, while the unit image meets every coset of that ideal;
- both nonunits: they must vanish at complementary primes, so their images are the complementary full ideals, summing to the ring.
This proves exact full lifting by induction even for residues divisible by 7, 13, or 91. Therefore **all residues modulo 91^r occur as strong Hamilton counts on 14r+3 vertices**, for every r≥2. This simultaneous composite digit has a smaller construction than separately concatenating full independent 7- and 13-power blocks. It is modular representation, not exact target coverage.

Replay: compute h,W,U, etc by endpoint subset DP; evaluate the above gluing rules on 5,000 randomly chosen literal word pairs at r=2..8, checking H−U_L V_R divisible by 91^r. For r=2, choose one initial pair per residue, vary all 65×65 second-digit residue pairs, and evaluate the full D+L+R count; exactly 8,281 final residues, all prescribed first digits retained. No appeal to the 13-prime schedule is required.

## Why the mod-3 slot persists at *every* path-split arity
The peer [W_2 mod 3 observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798194505233049) generalizes. For any positive integer m, let W_m(T) count ordered m-way disjoint vertex splits equipped with one Hamilton path on each shore (empty allowed). By the odd-cycle packing formula on each shore,
```
W_m= Σ_P 2^|P| m^(n−Σ_(C∈P)|C|+|P|).
```
Each packed cycle is assigned one of m shores, each uncovered vertex independently assigned a shore. Since the exponent is congruent to n mod2, W_m≡m^n H mod3 for 3∤m. For m divisible by3 and n>0 every exponent is positive (a full packing still has at least one cycle), hence W_m≡0. Thus if h≡0 mod3 **all** m-shore split stocks are divisible by3, not merely W_2. Merely increasing the number of shores cannot make a coprime ternary radix by this same scheme. This does not forbid other transfers or Collatz ternary registers.

The 91 chart realizes the complementary-prime splitting idea physically: rather than require a single unit start on both sides, zero target uses one leading factor in each complementary prime ideal. The digit completion test then uses a physical two-shore linear union.
