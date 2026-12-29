# Exact current-output ambiguity of alternating suffixes

This complements [Hadamard’s upper bound on periodic alternating stretches](https://app.slack.com/archives/C0CR5PHT4LR/p1798575648083059) by separating a finite suffix test from the periodic optimization. Let e=U−φV, λ=1−φ, L=φ−2, M=2φ−3 and U*=φ−1. The two legal terminal domains are I0=(L,M), I1=(M,U*). Chronological digit b applies e↦λe+(2−φ)b. Consequently, for t≥1:

- The image of all positive legal histories under suffix (01)^t is dense in (U*−φ^(−2t), U*). A leading 0 is always legal, 01 has fixed point U*, and the full initial interval has width 1.
- The image of histories eligible for suffix (10)^t is dense in (L,L+φ^(−2t−1)). The suffix requires last bit 0 before it starts (or the all-zero start); 10 has fixed point L, and I0 has width 1/φ. The zero start is already inside I0 and does not enlarge the image.

The isolated zero input likewise does not enlarge the first image. Density follows from the irrational rotation description for positive histories and the exact affine maps. These suffixes each end in one fixed terminal flag. For B≥3 the final flag has scaled length at most B/φ<B−1, so output digits do not repeat within it. Thus current-output ambiguity holds exactly when the respective open image interval contains an integer divided by B. In particular the counts of separating integer thresholds are respectively
     
    floor(B U*) − floor(B U*−B φ^(−2t)),
    ceil(B L+B φ^(−2t−1)) − ceil(B L).
     
The four endpoints are irrational at all t here: the two lower/upper endpoint sequences start at L and M and their nonzero irrational coefficients grow or vary under the Fibonacci unit recurrence; explicitly U*−φ^(−2t) has φ-coefficient 1+F_(2t), and L+φ^(−2t−1) has coefficient 1+F_(2t+1). These formulas also express threshold counts as strict endpoint counts if one works with different scaling conventions.

Therefore, putting δ_+=BU*−floor(BU*) and δ_−=ceil(BL)−BL, the exact tests are B φ^(−2t)>δ_+ and B φ^(−2t−1)>δ_−. In particular at every base there are nonconstant current-output alternating suffixes of length log_φ B−O(1). Along Fibonacci bases B=F_m, one of δ_+,δ_− is Θ(1/B) and the other is 1−Θ(1/B), since L=U*−1 and F_m φ−F_(m+1)=−(−1/φ)^m. Taking the appropriate suffix gives length 2 log_φ B−O(1) along this family. This is sharp-scale finite ambiguity, not proof that these stretches lie on a periodic inverse cycle or that they attain its synchronization coefficient.
