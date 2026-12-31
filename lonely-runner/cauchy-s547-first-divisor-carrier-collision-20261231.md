# S547: sharp first collision of maximal denominator carriers

Source [THM-390/S547](https://github.com/eliottcassidy2000/math/commit/fa44a9dd3082317cd9d9de048dfc96670c111762) proves the unique minimal open divisor cover within the AP speed bank. Generalize the maximal-divisor reduction of S546 from the pre-collision region to its first actual shared speed.

For M≥9 let J={floor(M/2)+1,...,M}, k=floor(M/4)+1. Then the minimum lcm of distinct a,b∈J is exactly B*=6k, and attained by the UNIQUE pair (2k,3k).

Proof: write a<b with g=gcd(a,b). Since b<2a, b/g≥3. If b/g≥4 then lcm(a,b)≥4a>2M; meanwhile 6k≤2M for M≥9 (write M=4(k−1)+r, 0≤r≤3). Otherwise b/g=3 forces a/g=2, since 3<2(a/g) and a/g<3. Thus a=2g,b=3g, and a>M/2 forces g≥k; the candidate (2k,3k) lies in J because 3k≤M. Equality requires g=k. This proves the minimum and uniqueness. The finite remaining small values M=3,...,8 can be read separately, not needed by the general theorem.

For B<B* the multiple sets of distinct J elements are disjoint, so the S546 generating polynomial holds and minimum cover is |J| (if B≥M). At B=B* the only common speed is B* itself, shared by the two maximal obligations 2k,3k. Their other multiples in [B*] are {2k,4k} and {3k}, respectively. The joint cardinality factor is
 Q(z)=z(1+z)^3+[(1+z)^2−1][(1+z)−1]
     =z+5z²+4z³+z⁴.
The first term selects the shared speed and freely chooses the three exclusive speeds; the second omits it and must hit both banks. Multiply Q by the usual nonempty-bank factors for all other J obligations, and freely select leftover speeds with (1+z)^R where R is B* minus the cardinality of the union of all multiple banks. The exact minimum cover drops by one to |J|−1, and every minimum cover at first collision must select B* and one speed from each remaining maximal bank. This is a precise first overlap correction rather than an extrapolation of the disjoint product.

Exact pair-lcm enumeration for every M=9,…,128 agreed with the unique (2k,3k) prediction. These are named divisor-cover obligations; they do not certify a global nonlonely clock. Primitivity of a selected cover must be tested separately unless its cardinality is >B*/2.
