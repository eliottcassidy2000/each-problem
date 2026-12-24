# S236: exact minimum, maximum and first defect of the periodic one-apex drift

**Status:** proved all period lengths in the archived one-apex word model, independently evaluated on 131,038 mixed words. Not a Chan–Pak or ternary-orbit coverage claim. Source [S236 offsets §4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/offsets/PROOF.md), inheriting [THM-4882](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4882-signed-one-apex-responses-slope-and-parity-classification-session198-clock-merged-positive-count-barrier.md). Positivity is known; here its sharp period-length extremizers and defect energy are quantified.

Let b=(b_0,...,b_(k−1)) be a nonconstant cyclic binary word, k≥2, q=2^k. Its periodic suffix in the transitive-chain one-apex grammar has H increment H(2W)=H(W)+W+(W mod2), H(2W+1)=H(W). The archived formula for m repetitions (after aligning the initial parity) is H_m=Aq^m+D(b)m+C, where D is obtained by evaluating the block increment at the formal fixed point W*=−value(b)/(q−1).

## 1. Exact extremal drift

Over all named mixed cyclic words of length k,

min D = (2^floor(k/2)+2^ceil(k/2)−2)/(2^k−1).

The minimizing words consist of one zero run and one one run of lengths differing by at most one. In particular the minimum is asymptotic to 2·2^(−k/2) at even length and (3/√2)·2^(−k/2) at odd length.

max D = k/3 at even k, attained only by the two alternating words.

max D = k/3−4/9+1/[9(2^k−1)] at odd k, attained exactly by the 2k words having one same-bit adjacency and otherwise alternating.

At even k≥4, among the nonalternating mixed words the maximum is

k/3−5/6+1/[2(2^k−1)],

attained exactly by a cyclic run of three equal bits with all other bits alternating (2k words). In particular this is the exact second drift level at every even k≥4.

## 2. Minimum: run-by-run proof

At the fixed point write W before bit i as −p_i, where p_i=0.overline(b_i b_(i+1)...) is the periodic binary fraction. It evolves by p_(i+1)=2p_i−b_i. A zero contributes b_(i−1)−p_i and one contributes zero; cyclic preceding bit equals the stored parity. Therefore D=Σ_{i:b_i=0}(b_(i−1)−p_i).

Suppose a zero run of length a is followed by a one run of length b. Let u be the binary fraction at the beginning of the one run; u≥1/2, and if v is the fraction beginning the next zero run then 1−u=2^(−b)(1−v)>2^(−b−1) since v<1/2. The total drift on the zero run is 1−(1−2^(−a))u=1−u+2^(−a)u > (2^(−a)+2^(−b))/2.

For t zero runs and t one runs, sum these bounds and use convexity of x↦2^(−x); the result is D>t·2^(−k/(2t)). If t≥2, k≥4 and this is at least 2·2^(−k/4) ≥ 2^(1−floor(k/2)). A single balanced zero/one pair has drift strictly below that last bound. Indeed for one run of each length a,b, before the zero run p=(2^b−1)/(q−1), giving exactly D=(2^a+2^b−2)/(q−1). The numerator is minimized precisely at balanced lengths a+b=k. This proves the stated minimum including equality conditions; k=2,3 cannot have two zero runs.

## 3. Fourier defect energy and stability

Let s_i=2b_i−1. Write C_j=Σ_i s_i s_(i+j) with cyclic indices. The 10 boundary count is (k−C_1)/4, and the number of zero→one pairs at lag j is (k−C_j)/4. Expanding p_i in binary, the exact drift is

D = k/8−C_1/4+(1/4)Σ_{j≥1}2^(−j−1)C_j.

In unitary finite Fourier coordinates this is Σ_θ f(c)|ŝ_θ|² with c=cos θ and
f(c)=(1−2c)(1−c)/[2(5−4c)].
The geometric series used is Σ_{j≥1} 2^(−j−1)cos(jθ)=(2c−1)/[2(5−4c)].

Let d=# same-bit adjacencies and define t_i=(s_i+s_(i+1))/2∈{−1,0,1}. Thus ||t||²=d and each |t̂|²=(1+c)|ŝ|²/2. Since
1/3−f(c)=(1+c)(7−6c)/[6(5−4c)],
we get the exact Green-kernel identity

k/3−D = d/2 − (1/18)Σ_{i,j} t_i t_j K_k(i−j),
K_k(l) = (2^(−l)+2^(−(k−l)))/(1−2^(−k)), 0≤l≤k.

Indeed the multiplier on t is (7−6c)/[3(5−4c)]=1/2−1/[6(5−4c)]. The inverse of 5I−2(S+S^−1) on a cyclic ring (S the unit shift) has entries K_k(l)/3: sum the infinite-line Green function 2^(−|l|)/3 over all translates by k, or verify the three-term recurrence and its delta source. This includes k=2 where the two cyclic directions coincide; the operator counts both.

The same multiplier lies in [1/3,13/27]. Therefore the universal stability inequality is

d/3 ≤ k/3−D ≤ 13d/27.

This inequality is on the actual named equal-neighbor defect, not a scalar estimate on the arithmetic address. It certifies that near-maximal drift forces few defects.

## 4. Maxima and exact first repair

d≡k mod2 because the number of sign changes around a binary circle is even. At even k, d=0 uniquely specifies alternation and gives D=k/3. At odd k, at least one same adjacency is forced: one-defect words exist, with loss at most 13/27, whereas d≥3 gives loss≥1. For d=1 the exact Green formula is 1/2−K_k(0)/18=4/9−1/[9(q−1)]; hence all 2k possible single-defect words maximize.

Now take even k≥4 and exclude alternation. d=2 is possible with loss at most 26/27, while d≥4 forces loss≥4/3. If the defects are separated by l∈{1,...,k−1}, their relative sign is (−1)^(l−1) since intermediate edges alternate. The loss is

1−[K_k(0)+(−1)^(l−1)K_k(l)]/9.

K_k(l)>0 and decreases strictly from l=1 to floor(k/2); it is symmetric in l and k−l. The smallest loss requires positive sign and maximum K_k(l), precisely l=1 or k−1. This is the triple-run defect, with loss 1−(q+2)/[6(q−1)]=5/6−1/[2(q−1)]. All claimed equality conditions follow from these local patterns. The bounds do not transfer to arbitrary port chains, nor to words whose lengths grow with the target.

## 5. Replay

For every mixed word of each length 2..16 (131,038 words), evaluate the S236 integer recurrence, obtaining numerator D_num=(q−1)D. Simultaneously calculate t_i and d. Exact identity checked:
18 D_num = 6k(q−1)−9d(q−1)+Σ_ij t_i t_j(2^(k−|i−j|)+2^|i−j|).
Check d(q−1)≤k(q−1)−3D_num and 9[k(q−1)−3D_num]≤13d(q−1). All extrema agreed after cross multiplication, including second-level maxima at k=4,6,8,10,12,14,16 with numerator 8,74,468,2558,12968,62802,294908, counts 2k each. The same recurrence can be replayed without Fourier arithmetic:
start c=1,e=0,p=last bit,alpha=beta=0; for each digit b, if b=0 set alpha+=c,beta+=e+p; update c=2c,e=2e+b,p=b. D_num=beta(q−1)−alpha·value(word).

## 6. Archive bridges

* [S213 transition-orbit formula](https://github.com/eliottcassidy2000/math/commit/091760260890be674440fa961bd16d97aa010cf9): its coarse score/cycle hash loses named transition data; here retaining the locations and signs of defects is what produces their exact interaction instead of only their count.
* [S62 patchwork LRC](https://github.com/eliottcassidy2000/math/commit/226372b784c4ff8a9807142835ea036ed7ae36ba): one skip-and-patch may or may not preserve the threshold. In the cyclic clock the single-triple repair is exactly optimal; this is a proved local model, not a transfer of the LRC conjecture.
* [S44 guarded native moves](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session44_guarded_native_moves_20261023/README.md): safe zero-mode compression and missing harmonic coordinates motivate eliminating the alternating mode, retaining the signed Green interaction.
* [Peer whole-resolution histogram](https://github.com/eliottcassidy2000/math/commit/80be761ca396ed895ff18141fadae231465a35cb) uses the same exact one-apex prefix recurrence to recover every resolved count. Here the periodic fixed point gives a deterministic, signed defect statistic instead of averaging the free exits. [Peer named direction covariance](https://github.com/eliottcassidy2000/each-problem/commit/897182082a3b574c053f7cd62dba1abd34bcc26c) similarly turns the cyclic signs into a quadratic form. The kernels are not identical.
