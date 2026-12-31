# Single signed-correlation gate for the alternating-zero stationary profile

Sources: [stationary cylinder compiler](https://github.com/eliottcassidy2000/each-problem/commit/d02184fe64da3c4ab5e5baf629154b2c96682ba8), [three-phase bound](https://github.com/eliottcassidy2000/each-problem/commit/05c57bdba726aa44ede194137171cf71f15ca5ee), and [Fourier packet obstruction](https://github.com/eliottcassidy2000/each-problem/commit/5e39998a3bb747d7eadf4e999f06ec2e79ec8adf). This isolates an explicit sufficient estimate for the ACTUAL martingale sequence, not a bound on arbitrary signed details.

Let f=Delta_(d−1), g=Delta_d, a=3/4, b=a³, U:z↦64z+42. The exact norm expansion is
||g||²/||f||² = c [1+2 sum_{q>=1} b^q Re<f,f∘U^q>/||f||²],
where c=a²(1+a²+a⁴)/(3(1−b²))=3/7. Parmenides bounds every nonmultiple-of-three correlation by 12/13 and others by 1, giving C=6627/6553. Merely improving the q=1 term reduces C by exactly (81/224)(12/13−r), with r=Re<f,f∘U>/||f||². Consequently if eventually r≤8/9 along the actual sequence, then the squared increment norm contracts uniformly at rate
C − (81/224)(12/13−8/9) < 0.99893 < 1.
The critical threshold is approximately 0.89184817665. This single signed correlation is enough for L² convergence, without controlling any other shift or proving a fixed-block uniform operator contraction. The conditional estimate implies absolute continuity of the stationary measure relative to Haar, not pointwise count convergence.

Independent floating-point replay of the exact stationary cycle compiler, d=4..11 (f=Delta_d in this table) gives q=1 normalized correlations −.21163, .03540, −.01984, −.00216, −.02323, −.00115, .00593, .00069. These numbers motivate but do not prove the eventual gate. Numerical evidence does not distinguish eventual decay from arbitrarily late resonance. The Fourier packet obstruction means we must exploit the special seed Delta_1 rather than general details.

Three archive lenses: [single-root marked spectra](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [ordered endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). No unrestricted Collatz result.
