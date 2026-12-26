<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->foreignId('brand_id')->nullable()->after('category_id')->constrained()->nullOnDelete();
            $table->string('origin', 100)->nullable()->after('weight');
            $table->string('material')->nullable()->after('origin');
            $table->unsignedInteger('sold_count')->default(0)->after('stock_quantity');
            $table->decimal('rating_average', 3, 2)->default(0)->after('sold_count');
            $table->unsignedInteger('review_count')->default(0)->after('rating_average');
            $table->string('meta_title')->nullable();
            $table->text('meta_description')->nullable();
        });

        Schema::table('product_variants', function (Blueprint $table) {
            $table->string('barcode', 100)->nullable()->after('sku');
            $table->unsignedInteger('reserved_quantity')->default(0)->after('stock_quantity');
            $table->unsignedInteger('low_stock_threshold')->default(5)->after('reserved_quantity');
        });

        Schema::table('users', function (Blueprint $table) {
            $table->string('status', 20)->default('active')->after('role')->index();
            $table->timestamp('last_login_at')->nullable()->after('status');
        });

        Schema::table('coupons', function (Blueprint $table) {
            $table->unsignedInteger('usage_limit_per_user')->nullable()->after('usage_limit');
            $table->json('applicable_category_ids')->nullable();
            $table->json('applicable_product_ids')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('coupons', function (Blueprint $table) {
            $table->dropColumn([
                'usage_limit_per_user',
                'applicable_category_ids',
                'applicable_product_ids',
            ]);
        });

        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['status', 'last_login_at']);
        });

        Schema::table('product_variants', function (Blueprint $table) {
            $table->dropColumn(['barcode', 'reserved_quantity', 'low_stock_threshold']);
        });

        Schema::table('products', function (Blueprint $table) {
            $table->dropConstrainedForeignId('brand_id');
            $table->dropColumn([
                'origin',
                'material',
                'sold_count',
                'rating_average',
                'review_count',
                'meta_title',
                'meta_description',
            ]);
        });
    }
};
