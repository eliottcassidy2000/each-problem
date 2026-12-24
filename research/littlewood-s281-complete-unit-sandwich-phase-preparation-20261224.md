# Exact modular preparation by all common unit-deletion sandwiches (S281)

Source: [S281 renewable receiver bank and paid doubling](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session281_chanpak_20261112/receiver/PROOF.md), [S281 fusion observation chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session281_chanpak_20261112/wildcard/PROOF.md). The source gave a sufficient orbit criterion using left-unit contexts. We classify ALL common same-root sandwiches of unit deletion counts that preserve the arithmetic spacings and a common continuing receiver, and give an actual central C9 example where the old left-only criterion fails but a right translation repairs it. This is not a universal wider-bank return theorem.

## 1. Every unit-deletion right context is a binary receiver digit

Let T_i be an actual nontrivial rooted bank with H_i=H0+2i and common (h,V,e). Other coordinates U_i,d_i,Q_i may differ, and k_i=0. A prior common C1 left preparation may be used to initialize the common receiver if only h,V agree, as in S281.

Use the inherited fusion matrix

    M(T)=[[h,U−h,d−h,H−h],
          [0,Q,0,V−h],
          [0,0,k,e−h],
          [0,0,0,h]].

A right unit-deletion context R has transitive deletion: order it v_0,...,v_(n−1) forward and write x_i=1 if v_i beats the root. Put x=Σ x_i 2^i. Then

    V_R−1=x,   e_R−1=−(x mod2),   Q_R=2^n,   h_R=1.

Proof: paths ending at the root via v_i choose an arbitrary subset of earlier transitive vertices, so contribute 2^i. Signed contribution is the negative binomial sum, zero except i=0, giving −x_0. Every nonnegative x is physically attainable by its finite binary incoming-cut word; leading zero digits may pad it. Singleton identity has x=0 and the same formulas with n=0. No negative context is used.

Similarly a left unit-deletion context has Q_L=2^a where a is the number of nonroot vertices. A common sequence of left and right fusions collapses by associativity to one sandwich L*T_i*R with h_L=h_R=1. We characterize this language only; rerooting, core surgery, or nonunit contexts that happen to preserve gaps via compensations are not silently included.

## 2. Exact iff for preservation of spacings and common receiver

Write ΔQ_i=Q_i−Q_0 and analogously ΔU_i,Δd_i. After right fusion,

    ΔV_i' = x ΔQ_i,
    Δe_i' = 0,       Δh_i'=0,
    ΔH_i' = 2i + x ΔU_i − (x mod2) Δd_i.

After left fusion L the receiver difference V is multiplied by Q_L>0. Thus common V at the end forces x ΔQ_i=0 for all i. Once that holds, the left operation changes every H by the same amount because all h,V,e agree. Consequently necessary AND sufficient for preservation of the original step2 bank and common final receiver is

    x ΔQ_i=0,
    x ΔU_i=(x mod2) Δd_i,       for EVERY i.

No approximation or finite search is involved. This proves an explicit phase-preparation criterion, not merely testing a common context AFTER it has been selected.

Classify the permitted x≥0:
- x=0 always (neutral right context).
- If any ΔQ_i≠0, no positive x works.
- If all ΔQ=0 and all ΔU=0, every even x works; odd x work iff all Δd=0.
- If all ΔQ=0 and some ΔU≠0, no positive even x works; at most one positive odd x works, determined by the simultaneous ratios Δd_i/ΔU_i (including each zero-ΔU equation).

This separates four physically different preparation types. Even a full continuing receiver (h,V,e) can fail to admit any new right shift; matching the deletion two-cover Q is the first necessary extra register.

## 3. Complete modular phase criterion for the paid doubling gate

Let r be the width in number of odd counts. The exact paid doubling gate of S280/S281 requires e=h, V>h+2r, V≡h+2r mod2h. After the admissible right context x, V becomes V+Q_0 x. Under every left unit-deletion context, V modulo h is multiplied by 2^a. Conversely any chosen exponent j≥0 can be implemented by the S281 preparatory word1 followed by zeros of total length n=j+1, lengthened by a period mod h to n≥2 and as large as necessary. It resets e=h and gives V'=2^n(V+Q_0 x)−h, paying the actual count shift and ensuring the height inequality.

Therefore within the specified common unit-deletion sandwich language, the modular condition for the particular paid doubling gate is **necessary and sufficient**

    exists admissible x≥0, j≥0:  2^j (V+Q_0 x) ≡ r (mod h).

Here j accounts for the half in the mod2h condition; any left context producing that condition must have V_final≡2r mod h and hence choose j one less than its exponent modulo the period of2. Conversely the one-emission left context realizes it positively and yields infinitely many scales by the inherited periodic preparation.

For an actual central bank (all coordinates other than H equal), every x works. The same modular access holds if Q,U common but d differs, because all EH shifts x even are allowed and h is odd. Put D=gcd(h,Q_0). The condition reduces EXACTLY to

    r ∈ {2^j V mod D : j≥0}.

Necessity modulo D is immediate; conversely solve Q_0 x≡2^(−j)r−V mod h if this condition holds. Extend to a nonnegative solution of the desired parity (modulus odd). Thus a physical right context can erase the part of the old phase obstruction invisible modulo gcd(h,Q), but it cannot erase the residual doubling-orbit obstruction. For Q differing the old modulo-h orbit condition is necessary as well as sufficient. In the unique-positive-odd-x case, test the union of two modulo-h doubling orbits. This is a complete classification of modular access of this preparation operation, not a classification of all ways to double width.

## 4. Literal new phase repair of the old C9 central pair

Use S276's actual C9 central pair H15381,15383 with common packet (h,Q,U,V,d,e)=(3357,50004,24089,29272,1865,1492). It has width r=2. The old left-only phase test FAILS:
- modulo9, 2^j·29272=2 requires j≡5 mod6;
- modulo373, it requires j≡62 mod372;
- 3357=9·373 and these residues are incompatible.

These are finite exact order/orbit comparisons (the orbit of29272 modulo373 has length372). But D=gcd(3357,50004)=9, so our criterion passes. Choose j=5, x=29; exact 2^5(29272+50004·29)≡2 mod3357. The right context is the actual transitive deletion of size5 with incoming-root cut29 (bit0 first), outgoing row masks

    [4,61,56,49,33,1].

Its independently counted values are H_R=9, V_R=30, e_R=0. After right fusion the lower count is644957 and V becomes1479388. Next apply the S281 one-emission left context word100000 (length6): lower count47985373, receiver V'=94677475 and e=h=3357. Its phase is now V'≡3361 mod6714, i.e. correct for r=2. At this receiver the actual paid carry uses z=(V'−h−4)/h=28202 even, P=2z=56404. The lower left context shift is h(g(P)−1)+(V'−h)P with g(P)=47103. The exact four consecutive odd outputs are

    5,340,205,058,459; 5,340,205,058,461;
    5,340,205,058,463; 5,340,205,058,465.

All from literal C9 bank, an actual right word, one left preparation and the inherited paid doubling gate, hence physical order37. This is not a new smallest witness claim; S276 already made four-count banks through a different compensated carry. The advance is an exact module-phase repair in a case provably inaccessible to the original left preparation. Periodic left contexts produce infinitely many translated four-count banks. The widened union STILL pays the receiving defect and is not claimed renewable.

```json
{
  "T": [
    4,
    61,
    56,
    49,
    33,
    1
  ],
  "H": 9,
  "U": [
    9,
    1
  ],
  "V": [
    30,
    0
  ],
  "H1": "644957",
  "V1": "1479388",
  "Hp": "47985373",
  "Vp": "94677475",
  "z": "28202",
  "P": "56404",
  "g": "47103",
  "N": "5340205058459",
  "N6": "5340205058465"
}
```

## 5. Why the archived renewable six-bank cannot use that repair

Independently recount the six original eleven-vertex seeds of S281 by literal subset path DP and endpoint complement sums. The C1 preparation gives:

```json
[
  {
    "H": 3385,
    "h": 15,
    "Q": 13824,
    "U": 9678,
    "d": 0,
    "V": 4797,
    "e": 15
  },
  {
    "H": 3387,
    "h": 15,
    "Q": 12288,
    "U": 8622,
    "d": 0,
    "V": 4797,
    "e": 15
  },
  {
    "H": 3389,
    "h": 15,
    "Q": 13824,
    "U": 9702,
    "d": 6,
    "V": 4797,
    "e": 15
  },
  {
    "H": 3391,
    "h": 15,
    "Q": 13824,
    "U": 9690,
    "d": 0,
    "V": 4797,
    "e": 15
  },
  {
    "H": 3393,
    "h": 15,
    "Q": 12288,
    "U": 8637,
    "d": 5,
    "V": 4797,
    "e": 15
  },
  {
    "H": 3395,
    "h": 15,
    "Q": 12288,
    "U": 8634,
    "d": 0,
    "V": 4797,
    "e": 15
  }
]
```

Q takes two different values 13824 and12288. Thus NO positive common right receiver shift can preserve the six-bank's full continuing V under an arbitrary common left context. The left-only orbit accessible for V=4797 mod15 has r6 at j≡3 mod4, exactly consistent with the source's even preparatory length choices. This is a rigidity of that SAME-root bank, not an obstruction to finding other source cores or unequal contexts. Independent controls over all 900 sandwiches with both unit-deletion context words of length1..4 give 120 legal receiver-and-gap preservations, precisely the x=0 right choices as predicted. Counts computed by actual inherited fusion matrices; raw seeds individually literal-DP checked.

## 6. Retrieval and boundaries

- [S281](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S281.md): receiver preparation sufficiency. This closes the phase question within common unit-deletion sandwiches, with explicit admissible-right criteria.
- [S276](https://github.com/eliottcassidy2000/each-problem/commit/19dea278af80a2c6cd7598a96f6e0ebe53c692f9): compensated ternary strata retained both physical carries. Here adding a right digit modifies the exact receiving phase; a single old scalar congruence cannot distinguish the two operations.
- [S269 Moon guarded CRT](https://github.com/eliottcassidy2000/each-problem/commit/98c832803933b64ffcf2364a775aa7a6dc17e38e): exact compatible modular rectangles still cannot imply integer targets. Here a specific residue repair is consumed by a genuine paid physical gate, with a large explicit height bill.
- [Noether S281–282 receiver normal form](https://github.com/eliottcassidy2000/each-problem/commit/b97f5e1c8681d83911c661cd685f0e260f3e6c8e): independent neutral pads align odd parts; the current result concerns common two-sided unit contexts once bank spacings and receiver agree. These are complementary operations.
- [Riemann S185 finite negative-intercept fence](https://github.com/eliottcassidy2000/each-problem/commit/73c212abae753a0f5a977fa9221ae6e179d38223) prices a named joint debt rather than current H: here Q equality is precisely the joint receiver needed for the right shift.

A larger actual bank with uniform Q and enough common coordinates can use the more permissive phase condition gcd(h,Q), but the next paid width doubling still creates a difference in receiver values. The present theorem does not repair that widened bank or fill arbitrary integer targets. Chan–Pak remains open.
