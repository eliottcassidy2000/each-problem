# Transfer 2770 — every odd Chebyshev apex has an exact real-fold discriminant

Source [KP S31an/HYP-3211–3213](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41367): the sevenfold Chebyshev/cyclotomic fold has cubic discriminant 49. The relevant identity extends to every odd n≥3, including composite n; the discriminant itself is therefore not a marker of prime apex.

Define V_0=2,V_1=x,V_(j+1)=xV_j−V_(j-1). For n=2m+1 write D_n=1+Σ_{j=1}^m V_j. Substitute x=z+1/z: V_j=z^j+z^-j, and z^m D_n=1+z+...+z^(n-1). Squaring the geometric sum after removing (z−1) yields
V_n(x)−2=(x−2) D_n(x)^2.
The m real roots of D_n are u_i=2cos(2πi/n), i=1,...,m, all distinct. For composite n this factors by the divisor d|n,d>1 into real cyclotomic factors of degrees φ(d)/2. Thus equioscillation and the squared fold do not themselves imply a prime apex or a rational cover cap.

The discriminant is exactly disc(D_n)=n^((n−3)/2). Proof: Q_n(z)=(z^n−1)/(z−1)=∏_i(z²−u_i z+1). At any nontrivial nth root ζ, Q_n'(ζ)=nζ^(n-1)/(ζ−1), hence |disc Q_n|=n^(n-1)/|∏(ζ−1)|=n^(n-2), since Q_n(1)=n. The quadratic factor discriminant magnitude is 4−u_i², whose product is |D_n(2)D_n(−2)|=n (V_j(2)=2 and V_j(-2)=2(-1)^j). The resultant of distinct quadratic factors is (u_i−u_j)²: evaluate the second at each root of the first, differences linear in z, root product1. Therefore |disc Q_n|=n · disc(D_n)². D_n real-rooted, discriminant positive, giving formula. Examples n3,5,7,9: 1,5,49,729; the last is composite and folds into degrees1,3. 

The factor degrees, not merely the squared discriminant or equioscillation, retain prime-specific data. This also connects to the binary critical-period factor deck of T29.3: a formal universal fold can preserve lower-field trace branches. No conclusion about LRC14 or Fermat primality.

Three source lenses [toral singular cyclotomic indices](https://github.com/eliottcassidy2000/math/commit/7faa847959cac946a98f6f2d2cda924b1fae32c5), [covering tight-locus conjecture](https://github.com/eliottcassidy2000/math/commit/a819623feabc44a7715a8986148c835e4a14fa70), [determinant lens](https://github.com/eliottcassidy2000/math/commit/b2e2e2126eac0fc6efdca32bd661b71a5f4f662f). Peer Ramanujan's marked Dickson fold counts similarly require distinct split/norm branches; the Chebyshev discriminant is an exact finite algebra result, not an equivalence to geometric realizability.
