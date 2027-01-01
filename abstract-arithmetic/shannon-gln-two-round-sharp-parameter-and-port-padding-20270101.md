# Two-round placement capacity and empty-port precision

Actual pinned [Placement.TwoRounds](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Rearrangement/Placement/TwoRounds.lean) and [Placement.Words](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Rearrangement/Placement/Words.lean) read in full. Rechecked the exact two_shifts lemma in EvenSpreading. No kernel replay.

1. TwoRounds.three assumes q B 2^(floor(T/2)+3)<=B*pi. In the actual proof the first two shift counts use m1=2^floor(T/2), m2=2^ceil(T/2), complementary directions. The exact source two_shifts bound on residual load is pi+1+m1+m2. At the final keyed placement the available slots are pi per key, and Enough requires q*(residual-target count)<=B*pi. Thus the hypothesis can be replaced in that argument by
```
q(1+m1+m2) <= B*pi.
```
This is a more substantial improvement than replacing the old 8·2^floor(T/2) by 1+m1+m2 alone: the displayed actual proof uses hq'=q*2^(floor(T/2)+3)<=B*pi, obtained by weakening the original h1 using B>=1. The strengthened source-level accounting skips both weakenings. It still implies q<=B*pi, which is the earlier prerequisite for stage, and the final Enough estimate is immediate after multiplying by q. All other source inequalities in three's proof use only that prerequisite and the final hq'. The shift contribution m1+m2 is minimized at balanced integer split T1+T2=T since replacing exponents u,v with u+1,v-1 decreases their sum when v>=u+2. No claim that this is an optimal actual placement network; it is the sharp charge justified by these scalar inequalities (previous result sharpens the underlying shift tariff further).

2. Words.rename currently charges s+|P'|(|C|+|Kv|), giving a zero constraint even at each existing image port where the implication is vacuous. All actual new constraints are indexed by (P'\rho(P))×(C⊕Kv), so the same conjunction construction only pays
```
s+(|P'|-|P|)(|C|+|Kv|).
```
Proof: on the image, mv_rename is already exactly the renamed net condition; off the image mv_rename_out is zero. Restrict the source's local conjunction to the finite subtype outside the range, whose cardinality is |P'|−|P| by injectivity. This is an upper size accounting, not a circuit lower bound.

3. Words.place_words_of chooses floor(|Kv|/w)+1 chunks, w=(T+1)^4. The earlier chunks lemma only needs a nonempty chunk index type and embedding Kv↪I×Fin w. Thus max(1,ceil(|Kv|/w)) is sufficient and is one less exactly at positive divisible payload sizes. All payload fields use the same forced output key register; its cost is charged once, not per chunk. Empty payload still retains one chunk for the Good key test. This produces a strict one-chunk saving at each positive exact multiple, not any change to the source asymptotic.

All three deductions are source-level modifications, not verified Lean patches. Archive lenses: [literal shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [dimension versus overlap](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [finite gaps and literal rounding](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). These are exact named routing budget refinements, not an abc theorem.
