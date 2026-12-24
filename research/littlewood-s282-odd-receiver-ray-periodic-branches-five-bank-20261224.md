# Fixed odd receiver rays: exact exponential/Jordan languages, and a compact renewable five-bank (S282)

Source: [S282 all-order receiver inversion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session282_chanpak_20261112/renewal/PROOF.md), [Noether's independent dyadic receiver normal form](https://github.com/eliottcassidy2000/each-problem/commit/b97f5e1c8681d83911c661cd685f0e260f3e6c8e). The source prescribes V; Noether observed neutral global sources align receiver values with common odd part. We study the entire scalar support of a fixed odd-part ray for the outer-transitive-padding universe, prove it cannot have arbitrarily wide consecutive banks, and use the ray alignment to find a much smaller renewable five-bank. We do not improve the source's nine/eighteen width record.

## 1. Reduce all outer padding on a dyadic ray

Fix a nonempty deletion core D with odd h=H(D), and its finite list of all actual rooted cuts C_x. Write V_x=h+s_x and Q the deletion two-cover. In S282's universe TT_a → D → TT_b, with incoming prefix/suffix integers p,q,

    V=h(1+p)+2^a(s_x+Qq).

Let v be a fixed positive odd integer and allow V=2^k v at ANY k≥0. Reducing modulo 2^min(a,k) and using h odd forces p≡−1 modulo 2^min(a,k). Thus precisely the first min(a,k) incoming prefix bits are ones; these vertices are GLOBAL sources in the rooted tournament. Deleting them preserves H and h and divides V by 2 for each one (the inverse of the neutral source action). We arrive either at:
- V=v, with residual outer prefix, in the S282 exact finite scalar inverse at prescribed V; or
- a=0, V=2^j v for j≥0, i.e. C_x followed by a transitive suffix.

Conversely global source padding restores any compatible higher receiver on the same dyadic ray without changing H. Thus the scalar set over the WHOLE ray is exactly a finite union of the single V=v fiber and zero-prefix suffix families. For the source's global h3 and h5 classifications (single strong deletion core plus singleton padding) this reduction covers every rooted tournament of that deletion count. At h such as15 with arbitrary internal neutral gaps between distinct SCCs, our finite-core result applies only when those internal gaps are fixed or a finite library is supplied. No unrestricted h15 minimization is inferred.

## 2. Exact arithmetic and eventual scalar form of a zero-prefix suffix

With fixed actual C_x, the suffix integer is

    q_j=(2^j v−V_x)/Q.

Factor Q=2^s Q_o with Q_o odd. For j≥s, a solution requires 2^s | V_x. Otherwise only finitely many j can work. If it divides, put c=V_x/2^s, n=j−s. For a nonnegative integer solution q=(2^n v−c)/Q_o, compute the n low bits q_i and the integer carries starting at c_0=c:

    q_i=c_i mod2,
    c_(i+1)=(c_i+Q_o q_i)/2.

This is the exact low-bit division algorithm for Q_o q+c=2^n v. The remaining high suffix integer is (v−c_n)/Q_o. It must be a nonnegative integer. Conversely these conditions recover the whole actual q by multiplying out the carry recurrence. This is not a merely modular acceptance test.

Whenever c_i>Q_o the positive excess shrinks under division by two, so after finitely many steps c_i enters [0,Q_o]. Inside that interval, 0 and Q_o are fixed; every interior carry follows multiplication by 2^(-1) modulo Q_o and stays interior. Hence the carry and q bits are eventually periodic, with period p dividing ord_(Q_o)(2) (p=1 at Q_o=1). In each eventual phase, the high suffix is fixed. For any successful phase the incoming q-word, in least-significant-first order, is a fixed prefix, m repetitions of a fixed p-bit pattern, and a fixed high suffix; extra high incoming-zero digits do not affect H.

For a transitive deletion suffix R, let P be the ordinary outgoing binary word (read incoming q bits low to high, complementing). Let G=g(P), g as in S276/S282 with g(0)=1. Appending bit b changes P to2P+b and G to G+1_(b=0)(P+(P mod2)). Therefore after a fixed repeating word, once its end parity has stabilized,

    P_(m+1)=T P_m+C,       T=2^p, C≥0,
    G_(m+1)=G_m+D P_m+E,   D,E≥0.

Here D is positive precisely if the repeat has at least one outgoing-zero bit. If D=0 there is no g increment and E=0. If the repeat has all outgoing-zero bits so C=0 and P_m=0, G also stays constant. Otherwise P_m grows exponentially whenever P_0>0 or C>0. A fixed final suffix is another such affine operation after tracking its starting parity. Thus, after at most one full repeating period to settle the parity boundary, the suffix Hamilton count has form α T^m+β m+γ with rational coefficients. It is either eventually constant or has strictly positive leading coefficient: if G gains from an incoming-one in the repeating word or fixed tail at an exponentially large P, its leading term is positive; if no such gain occurs, G stays fixed. There is no purely linear unbounded case. This retains both Jordan memory and the actual word owner.

By physical fusion with C_x,

    H(C_x*R)=H(C_x)+h(H_R−1)+(U(C_x)−h)q−(d(C_x)−h)(q mod2).

The last term is eventually fixed on every phase. The unsigned endpoint factor U−h≥0. If positive, q grows exponentially with positive coefficient; if zero, only the previous H_R growth remains. No cancellation of positive exponential terms is possible. Therefore the **whole scalar family on each successful eventual phase** is eventually constant, or of the form

    H_m = α 2^(pm)+β m+γ,   α>0,

with an explicitly computable finite initial transient. The coefficients satisfy the exact order-three recurrence with characteristic (X−2^p)(X−1)². This is a physical scalar-support statement, not a claim that all exponential-linear sequences are attainable.

## 3. Sparse and finite width on every fixed receiver ray

For a fixed finite library of actual deletion cores, h and v fixed, there are finitely many core cuts, preperiods, and phases. By Section1–2 the entire ray-aligned H support is a finite set plus a finite union of exponential-linear sequences with positive leading coefficient. Hence:
- at most O_(library,v)(log X) distinct H≤X;
- the maximum length of a consecutive-odd run on this particular complete ray is finite;
- there is a terminating all-range procedure to find its exact maximum, not just scan a cutoff.

For the width claim, suppose there are R nonconstant sequences and F exceptional/constant values. Beyond a computable finite cutoff, each sequence's increasing gaps are larger than 2R (and all exceptional values have passed). Any R+1 consecutive odd values in that tail would require one sequence to supply two within distance2R, contradiction. The finite prefix up to the cutoff enlarged by 2R contains all possible longer crossing runs, so enumerate it using exponential monotonicity on each eventual sequence. This is a rigorous bound for this fixed ray and library, not a uniform maximum independent of v or core library. It explains why even allowing independent neutral source padding with arbitrary exponents cannot turn one receiver ray into a broad universal integer supplier. The missing resource must change the odd receiver part or the deletion core architecture.

## 4. Literal compact five-bank by aligning odd receivers

A finite search using S282 inversion for h15 and grouping by oddpart V (rather than only V) gives the five raw H values281,283,285,287,289 at receivers339,339,339,678,678 respectively. Align the first three with one global source to reach V678; prepend one common global source to reset e=0. The five literal resulting rooted tournaments (root0, outgoing row masks) are:

```json
[
  {
    "H": 281,
    "order": 10,
    "T": [
      456,
      1021,
      1017,
      1008,
      609,
      705,
      896,
      784,
      560,
      1
    ],
    "p": {
      "H": 281,
      "h": 15,
      "Q": 1920,
      "U": 381,
      "V": 1356,
      "d": 15,
      "e": 0
    }
  },
  {
    "H": 283,
    "order": 10,
    "T": [
      456,
      1021,
      1017,
      864,
      521,
      529,
      560,
      632,
      752,
      1
    ],
    "p": {
      "H": 283,
      "h": 15,
      "Q": 1728,
      "U": 351,
      "V": 1356,
      "d": 15,
      "e": 0
    }
  },
  {
    "H": 285,
    "order": 11,
    "T": [
      440,
      2045,
      2041,
      2000,
      2016,
      1992,
      1921,
      256,
      512,
      1153,
      385
    ],
    "p": {
      "H": 285,
      "h": 15,
      "Q": 3072,
      "U": 624,
      "V": 1356,
      "d": 6,
      "e": 0
    }
  },
  {
    "H": 287,
    "order": 10,
    "T": [
      352,
      1021,
      921,
      945,
      993,
      964,
      908,
      769,
      512,
      1
    ],
    "p": {
      "H": 287,
      "h": 15,
      "Q": 1920,
      "U": 381,
      "V": 1356,
      "d": 15,
      "e": 0
    }
  },
  {
    "H": 289,
    "order": 10,
    "T": [
      336,
      1021,
      921,
      945,
      992,
      965,
      908,
      769,
      512,
      1
    ],
    "p": {
      "H": 289,
      "h": 15,
      "Q": 1920,
      "U": 381,
      "V": 1356,
      "d": 15,
      "e": 0
    }
  }
]
```

All five have common (h,V,e)=(15,1356,0), at orders10,10,11,10,10. Independent literal subset path DP and root-ending signed masses verify every coordinate. Hence they form a renewable FIVE-bank at a small absolute location; arbitrary common left unit-deletion fusions preserve its count differences and common receiver. This does not enlarge the source's best width9, and width5 does not lie in the left doubling orbit of1356 mod15. The two-sided common unit preparation theorem of [S281](https://github.com/eliottcassidy2000/each-problem/commit/666929ac62bec910d0edeb5dca50d772d6303aae) shows differing Q also forbids a positive common right repair (Q1920,1728,3072). Thus this bank illustrates count-neutral compact alignment, not an 10-count doubling.

Discovery scope: h15 deletion cores A,D,E from source, B/C in both orders with 0..4 internal singletons (arbitrary incoming cuts), outer padding inverse exact for each tested V. Grouped all V≤1,500,000 with odd part<300,000. 637,486 V queries, 36,072,427 accepted parameterizations (duplicates retained in the count); maximal run nine, the previously archived 54365..54381 bank at oddpart69939. These finite observations do not establish a width9 maximum outside the box or core list. All formulas for this search are the inherited exact fusion and the prescribed V inverse, with integer arithmetic; only the five-bank above independently literal-recounted here.

## 5. Exact periodic-law controls and a boundary correction

For actual cuts of A,D,E,BC,CB and one internal singleton, odd v≤31, compute each eligible congruence phase of the division carry. After entering preperiod and adding one full period (needed to stabilize the outgoing parity and leading-bit boundary), compute five exact values and check the recurrence (X−2^p)(X−1)^2. 434 checks across 217 eligible phases, 80 constant phases. A preliminary test without the one-period initialization failed at a zero suffix; the theorem explicitly keeps that initial transient and does not extend the recurrence through it.

Example:

```json
{
  "core": "D",
  "x": 2,
  "Q": 216,
  "V": 72,
  "v": 9,
  "j": 18,
  "L": 18,
  "seq": [
    "16689927",
    "4375140019041",
    "1146916705103686587",
    "300657332742700745272341",
    "78815515834502544168577576047"
  ]
}
```

Here p=18; consecutive differences do not simply scale by2^18 because the retained linear/Jordan channel is nonzero. The exact recurrence holds after the guarded initialization. This reinforces the arc from S282's interleaved-tape Jordan memory: a finite periodic carry law can supply absolute coefficients without approximation, but an isolated leading zero cannot be erased as a state.

## 6. Retrieval map

- [S282 fixed receiver inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session282_chanpak_20261112/SYNTHESIS.md): exact V fibers and renewable9. Here fixed oddpart V extends to an infinite union, but remains an explicitly finite union of exponential/Jordan scalar branches.
- [Noether S281–282 finite-core receiver normal form](https://github.com/eliottcassidy2000/each-problem/commit/b97f5e1c8681d83911c661cd685f0e260f3e6c8e) supplies the crucial independent-neutral alignment operation. We use it to find the compact five-bank and prove a fixed-ray limit rather than claim the alignment idea itself.
- [S276 ternary carry strata](https://github.com/eliottcassidy2000/each-problem/commit/19dea278af80a2c6cd7598a96f6e0ebe53c692f9): common-growth transport of differences depends on actual reflected low digits, whereas this exact fixed odd receiver generates periodic division digits.
- [S281 unit sandwich phase](https://github.com/eliottcassidy2000/each-problem/commit/666929ac62bec910d0edeb5dca50d772d6303aae): distinguishing independent neutral padding and common right translation; the five-bank's explicit Q obstruction is a necessary extra coordinate.
- [S280 Smith switching machine](https://github.com/eliottcassidy2000/each-problem/commit/b01ab2cfb41392a14da886362672ebaf7520f1f7): finite carry automata under fixed precision, here entire integer division eventually repeats along a fixed ray.
- Riemann [S185 negative-intercept vertex fence](https://github.com/eliottcassidy2000/each-problem/commit/73c212abae753a0f5a977fa9221ae6e179d38223): another fixed named receiver constraint can restrict core size independently of current absolute count.

Next: variable oddpart receiver and variable internal-gap cores, so the count of actual periodic branches can grow; or find a different renewal operation whose receiver ray is no longer fixed. The global Chan–Pak target selector and widened-bank rearming are still open.
