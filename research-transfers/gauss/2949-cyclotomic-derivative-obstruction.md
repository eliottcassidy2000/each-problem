# S2949 — exact higher-derivative obstruction to the covering ladder
Source https://github.com/eliottcassidy2000/math/commit/7a761989a9663b6ecf48b17d298b627eb39efead (S71). Convexity is not standard self-concordance and a positive real-valued ladder is not a Lorentzian polynomial merely because its reciprocal is convex.

For x>1 set M=x/(x²−x+1), f=1/M=x−1+1/x. The self-concordance ratio |f'''|/[2(f'')^(3/2)]=3sqrt(x)/(2sqrt(2)). It exceeds one for all x>1 and goes to infinity; no fixed positive scaling of f makes it standard self-concordant on the unbounded interval. Also f remains finite at x=1, so it is not a barrier there.

More sharply, write α=(1+i√3)/2 and θ=arg(x−conj α)=arctan(√3/(2x−1)). Let r=|x−α|. The partial fractions of M have conjugate residues A=α/(α−conj α)=(1/√3)exp(−iπ/6) at α and conj A at conj α. Differentiating yields exactly
(-1)^k M^(k)(x)/k! = 2/(√3 r^(k+1)) cos((k+1)θ−π/6).
Hence the first *strictly negative* alternating derivative occurs at k=floor(2π/(3θ)) (the prior one can be zero if its angle is exactly π/2). At x=14 it is k=32. This proves M is not completely monotone on any tail interval. The cutoff grows ~4πx/(3√3), directly controlled by the complex sixth-root pole angle rather than a conjectural geometric classification.

The positive Dedekind magnitude D=(1−1/(x²−x+1))/12 is indeed increasing and strictly concave for x>1, with D''=−x(x−1)/(2(x²−x+1)^3)<0, hence also strictly log-concave. These are exact different notions: low-order concavity, all-order derivative failure and failure of self-concordance. None transfers to an unrestricted covering-minimum bound; no Lorentzian stability is claimed.
