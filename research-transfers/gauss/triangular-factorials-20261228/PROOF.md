# Triangular factorials: a complete short derivation from the verified cyclic height theorem

**Result.** For nonnegative integers n and positive integers u, n! = u(u+1)/2 holds precisely for (n,u)=(0,1),(1,1),(3,3),(5,15). Thus the only values are 1, 6, 120.

**Provenance and scope.** Kika Zen-U Hotta's [December 15 manuscript, Theorem 1.4](https://hexagonmath.org/pdf/2612.02559v1) already reports this result. We do not claim priority. The following derivation checks the source-level specialization directly, uses only two very coarse linear local gain estimates instead of Hotta's multiplicity table, and independently gives a 17-modulus finite certificate. It takes the formally established cyclic height theorem, and a classical explicit prime bound, as cited mathematical theorems. No conjectural abc inequality or IUT premise is used. The triangular-factorial derivation itself is not claimed to be compiled in Lean.

## 1. Exact imported theorem
At revision d8a83e95f2784780115951f4e26343f0de305676 of openai/math, the proof of Beal in [Main.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Main.lean) constructs the term global_of_spectral @Spectral.inequality localBridge. [Bridge.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Bridge.lean) gives its type Global Shape.Local, with definition in [Global.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Global.lean). [Local.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Local.lean), [Cover.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Cover.lean) and [Jets.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets.lean) specify the exact local conditions. The [independent MIT verification report](https://math.mit.edu/~drew/beal/) checks the Beal challenge and its dependencies. Our use of the general intermediate statement is a mathematical specialization, not an inference from the final Beal statement.

For reference, choose the hex shape (s.n=3), a primitive cube root w, a two-element conjugation/inversion-stable set R of nonzero ratios avoiding ±1, and a singleton pair (alpha,beta). For q>1 let
 B(q)=2 log q + 2(q/(q-1) log q - log(q-1)) - 4.83.
If every complex image satisfies log(|alpha|^(2/3)+|beta|^(2/3))<=A and every p-adic image admits the prescribed Local gain g_p with padMin<=cap_p, with g_p<=Local gain+padMin, and both prime families finitely supported and 9+sum cap_p log p<=A, the imported theorem bounds
 sum g_p log p <= A + (log 3)/2 + max(0, log 3+B(q)).
This follows literally by substituting shape hex and |R|=2 in Global. We will have padMin=cap_p=0 everywhere.

A jet D on the p-adic algebraic closure takes values in the completed algebraic closure and obeys
 v(D(x+y)-D(x)-D(y)) >= min(v(x),v(y)),
 v(D(xy)-xD(y)-yD(x)) >= v(x)+v(y).
Write L(x)=max(0,v(x)-v(Dx)), and w_p=1[p=3] (distinct from the cube root w). The inactive Local choice allows
 g <= -w_p/2 + min(0, |v(x)|/3-L_0)
when every jet has loss at most L_0. For x near epsilon_j=(-1)^j, j=0 or 1, with v(x-epsilon_j)>=s and v(D(x-epsilon_j))>=s-1 for every jet, and s>3w_p/2, put f_j=(1-j)w_p/2 and l_j=s-(3/2-j)w_p. The active condition allows 0<=d<=c<=l_j, d<=l_j-1 and
 g <= 2 f_j + 2/(q-1) [sqrt(r_j*d*(2c-d))-c],
 where r_0=q(3/4)^(1/4), r_1=q(1/12)^(1/4).
The light condition gives g<=2 f_j+min(0,l_j-1). These are direct substitutions from Local and Cover. The norm bounds in Jets correspond to valuation bounds under v(p)=1. All subsequent jet bounds hold for every jet, not a selected derivation.

## 2. Local calculation for a consecutive pair
Let B,C be positive consecutive integers in either order, P=BC, H=log max(B,C). First take C=B+1 and alpha=sqrt C+sqrt B, beta=sqrt C-sqrt B. Their product is 1. Interchanging B and C gives product -1. Both are algebraic integers and units at every finite place. Thus t=alpha/beta is nonzero and not ±1; changing signs of either radical maps t to t^{-1}, and all algebraic conjugates lie in the stipulated pair. R={t,t^{-1}} is stable independently under inversion and conjugation, so both inverseStable clauses hold. Choose A=H/3+10; the complex triangle bound is H/3+(5/3)log 2, and the cap condition is immediate.

The following elementary facts give the Local hypotheses. The jet laws imply D(0)=0, v(D1)>=0, and integrality of D(a) for every integer a by addition and subtraction. Applying the product law to xy and to x=(x/y)y gives L(xy),L(x/y)<=max(L(x),L(y)). Hence for a nonzero integer a=p^m a_0 with unit a_0, L(a)<=1; when p does not divide a, L(a)=0. From the product law on z^2=a, L(z)<=L(a)+v(2). Sums and differences of two inputs have derivative valuations at least the minimum of their respective valuations and derivative valuations (use multiplication by -1 for differences).

If p divides P, it divides exactly one endpoint, with exponent m=v_p(P). We have t-1=2sqrt B/beta and t+1=2sqrt C/beta. For the appropriate j=0 (p|B) or j=1 (p|C), v(t-epsilon_j)=m/2+v(2). The loss of beta is <=1+v(2) because beta is a unit and the derivative of either radical is at least -1-v(2). The quotient and product estimate gives the same loss bound for t-epsilon_j. Thus its derivative has valuation >=m/2-1. This verifies the required jet bounds at s=m/2 in every embedding, including p=2.

If p does not divide P then p is odd (P even); both radicals and alpha,beta are p-adic units with integral derivatives. Thus L(t)=0. Inactive gain 0 works except at p=3, where -1/2 works. All supports are finite.

## 3. Two rational slopes suffice
Set q=13/4. Put lambda_j=(sqrt(r_j)-1)/(q-1). The exact rational comparisons
 (1+(q-1)*0.328)^8 < q^4*3/4,
 (1+(q-1)*0.142)^8 < q^4/12
 show lambda_0>0.328, lambda_1>0.142. Their mean exceeds 0.235.

At p != 3 dividing P, take m=1: light gain -1/2. For m>=2 choose c=d=m/2-1, allowed by the active inequalities. This gives gain >=lambda_j*(m-2), since the score reduces to 2c lambda_j. Apply the global theorem once for each ordered consecutive pair, then average the two complete inequalities. Every prime dividing P sees both flags, not an independently chosen local flag. Its mean gain is therefore >=0.235m-0.735 (indeed the loss is at most 0.470 when m>=2).

At p=3 dividing P with m>=5 choose c=d=(m-5)/2. Both flags satisfy all local depth limits; their mean gain is >=0.235(m-5), ignoring the nonnegative 2 f_j. When 1<=m<=4, all ratios t are units with loss <=1, so the inactive gain -3/2 works, and is >=0.235m-3. For m=0 inactive -1/2>=-3. In every case the mean gain at 3 is >=0.235m-3.

Adding gives
 0.235 log P - 0.735 log rad(P) - 3 log 3
 <= H/3+10+(log 3)/2+max(0,log 3+B(13/4)).
We may include p=3 in the radical expense to weaken the lower bound safely. Since H <= (log P+log 2)/2, and B(13/4)<0 (use log(13/4)<1.18, log(9/4)>0.8), log 2<0.7, log 3<1.1, the constants total less than 16. Since 0.235-1/6>0.068, we obtain the simple universal inequality:
 **0.068 log P < 0.735 log rad(P)+16.**   (★)
No optimized ten-row gain table is needed.

## 4. All large factorial indices are excluded
More generally suppose P=d n! where d is a positive integer all of whose prime factors are <=n (in particular d=2 for n>=2). Then log rad(P)=theta(n) and log P>=log(n!)>=n(log n-1). By Rosser–Schoenfeld [1962, Theorem 9](https://denisevellachemla.eu/Rosser-Schoenfeld-1962.pdf#page=8), theta(n)<1.01624 n, unconditionally. For n>=200000 we have log n>12 (e<2.72 and (2.72)^12<200000). The left of (★) exceeds 0.748n, while the right is <0.735*1.01624n+16 <0.748n. Contradiction. This proves the uniform cutoff for all n-smooth multipliers d, independent of the size of d.

Alternative avoiding any analytic prime estimate: the elementary primorial bound rad(n!)<=4^n yields contradiction for n>=2^25, since log n>=25 log 2>17.25, so 0.068(log n-1)>1.105, whereas 0.735 log4+16/n<1.03. The existing independent archive sieve already covers that cutoff. The smaller 200000 cutoff below uses the classical bound to make our own independent replay short.

## 5. Finite certificate
The condition is exactly that 8n!+1 is a square. For each of the following primes above 200000, calculate n! mod p incrementally, and remove n if 8n!+1 mod p is not a square (zero counts as a square). Each prime is trial-division certified by the replay; all integer operations are exact. The universe 1<=n<200000 has 199999 indices.
 
Moduli: 200003, 200009, 200017, 200023, 200029, 200033, 200041, 200063, 200087, 200117, 200131, 200153, 200159, 200171, 200177, 200183, 200191.
Survivor counts: 100181, 49812, 24795, 12368, 6123, 3052, 1512, 775, 394, 194, 104, 54, 32, 16, 9, 5, 3.
Final survivors: 1, 3, 5.
Direct substitution: 1!=T_1, 3!=T_3, 5!=T_15 and 0!=1. Thus the theorem follows from the cited proven height inequality, the above elementary specialization, and the exact finite certificate.

## Prior archive links and independent scope
- [5,040 smooth divisor multipliers](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-triangular-factorials.md): previously conditional on a radical or weighted height hypothesis. The present argument supplies a direct coarse bound from the actual cyclic Local rules.
- [Ramified Pell index and 33-million modular sieve](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/moore57_local_20261227/TRIANGULAR.md): independent prior finite certificate; the fundamental Pell constraints are not required for the present proof.
- [Previous 5,956 cutoff from Hotta's weighted proposition](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/moore57_local_20261227/HEIGHT.md): that smaller cutoff imported the preprint's specialization without checking it. Our larger cutoff dispenses with those weights and checks the underlying interface directly.

The main conceptual bridge is the two-order coupling: the consecutive product is kept exactly while a single pair of local flag spectra is averaged globally. It parallels the corpus's marked quotient and full-sheet overlap results. This proves the triangular factorial classification, but not a global abc power bound, Moore57, or any claim of new priority. The finite replay and the numerical constants are independent checks; the cited general Lean theorem is used at its verified revision rather than rebuilt here.
