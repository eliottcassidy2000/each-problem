# Transfer 347 — nonmonomial cancellation defeats the axis-precision clock

Source [Carmichael character session Oct19](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/carmichael_character_session_20261019/README.md), index4992; inherited [power retractions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/carmichael_frobenius_20261019/CARMICHAEL_POWER_RETRACTIONS.md) asks which nonmonomial quotients retain the monomial exact clock.

Counterexample with same constant and p-power axis precisions, different uniform clocks. Over Z/9 let

    A=(Z/9)[T]/(3T²,T³+3T), 
    B=(Z/9)[T]/(3T²,T⁴).

Both have constant precision2, T precision2, T³ precision1, no T^9. Indeed A is the monic cubic quotient followed by the additional 3T² relation; multiplying that relation by T gives 3T³=−9T=0, so its additive basis has coefficients mod9,mod9,mod3 at 1,T,T²; T³=−3T≠0. B has monomial coefficients mod9,9,3,3. Both share axis maximum H=2. For e=561 (or any e divisible by3 but not9, odd and e≥5), the exact uniform Teichmüller clock of B is 2 by the source theorem. A instead has clock 1.

Proof: maximal ideal I=(3,T) has I^4=0. For u=3a+bT+cT²∈I, 3u=3bT, 3u²=0, u³=b³T³=−3b³T. Thus (1+u)^3=1+3(b−b³)T=1, since 3|b−b³. Every unit is a sign ±1 times 1+u; raising to odd e divisible3 leaves the sign. Every nonunit lies in I and vanishes on raising to e≥4. Thus every element reaches its constant Teichmüller lift in one step, but T is not initially fixed, so exact clock1. The discrepancy is the nonmonomial cancellation 3T+T³=0 inside the binomial expansion!

General characteristic-p supplement: if A is a finite local F_p algebra with residue F_p and nilpotent radical I, and e=p^s m≡1 mod(p−1), p∤m, then the uniform clock is the least r with u^(p^(sr))=0 for every u∈I. The unit component (1+u)^(e^r)=(1+u^(p^(sr)))^(m^r) equals 1 iff the nilpotent is zero, because the binomial quotient by the nilpotent has invertible constant m^r. The same condition also kills every nonunit since m^r≥1. Frobenius additivity makes this test generatorwise on any generating set of I, even with nonmonomial relations. Mixed characteristic lacks this additivity; the displayed pair prices precisely one failure of the bare axis maximum. No general Carmichael count or Jacobian inference.
