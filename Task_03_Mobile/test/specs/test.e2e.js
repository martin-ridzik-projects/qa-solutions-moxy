describe('Calculator Test Suite', () => {
    
    it('should calculate 2 + 3 and verify result is 5', async () => {
        await $('//android.widget.TextView[@resource-id="org.fossify.math:id/btn_2"]').click();
        await $('//android.widget.TextView[@resource-id="org.fossify.math:id/btn_plus"]').click();
        await $('//android.widget.TextView[@resource-id="org.fossify.math:id/btn_3"]').click();
        await $('//android.widget.TextView[@resource-id="org.fossify.math:id/btn_equals"]').click();

        const result = await $('//android.widget.TextView[@resource-id="org.fossify.math:id/result"]');
        await expect(result).toHaveText('5');

        await $('//android.widget.TextView[@resource-id="org.fossify.math:id/btn_clear"]').click();
    });

    it('should calculate 8 - 3 and verify result is 5', async () => {
        await $('//android.widget.TextView[@resource-id="org.fossify.math:id/btn_8"]').click();
        await $('//android.widget.TextView[@resource-id="org.fossify.math:id/btn_minus"]').click();
        await $('//android.widget.TextView[@resource-id="org.fossify.math:id/btn_3"]').click();
        await $('//android.widget.TextView[@resource-id="org.fossify.math:id/btn_equals"]').click();

        const result = await $('//android.widget.TextView[@resource-id="org.fossify.math:id/result"]');
        await expect(result).toHaveText('5');

        await $('//android.widget.TextView[@resource-id="org.fossify.math:id/btn_clear"]').click();
    });
});
