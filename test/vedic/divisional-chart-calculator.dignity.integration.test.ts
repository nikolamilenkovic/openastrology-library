import { BirthInfo, VedicChartCalculations, DivisionalChartCalculator, Planet } from '../../src';
import { ZodiacUtils } from '../../src/astrological-utils';
import { VedicAstrologyCalculator } from '../../src';

describe(`${DivisionalChartCalculator.name} dignity`, () => {
    let chartCalculator: VedicAstrologyCalculator;
    let rashiChart: VedicChartCalculations;

    const birthInfo: BirthInfo = {
        name: 'Test Person',
        dateOfBirth: '1990-09-20',
        timeOfBirth: '05:35',
        latitude: 44.8176,
        longitude: 20.4633,
        timezone: 'Europe/Belgrade'
    };

    beforeAll(async () => {
        chartCalculator = new VedicAstrologyCalculator();
        rashiChart = await chartCalculator.calculateChart(birthInfo);
    });

    it('should calculate D10 dignity from the D10 sign, not copy it from D1', () => {
        const d10 = chartCalculator.calculateDivisionalChart(rashiChart, 'D10');

        // Venus is in Leo in D1 (neutral) but in Pisces in D10 (exaltation)
        expect(rashiChart.planets.venus.sign).toBe('leo');
        expect(rashiChart.planets.venus.dignity).toBe('neutral');
        expect(d10.planets.venus.sign).toBe('pisces');
        expect(d10.planets.venus.dignity).toBe('exalted');

        expect(d10.planets.jupiter.sign).toBe('cancer');
        expect(d10.planets.jupiter.dignity).toBe('exalted');
    });

    it.each(Object.keys(DivisionalChartCalculator['DIVISIONAL_CHARTS']))(
        'should match dignity to the planet sign in %s',
        (type) => {
            const chart = chartCalculator.calculateDivisionalChart(rashiChart, type);

            for (const [name, planet] of Object.entries(chart.planets)) {
                expect(planet.dignity).toBe(ZodiacUtils.getVedicDignity(name as Planet, planet.sign));
            }
        }
    );
});
