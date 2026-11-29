<?php
/**
 * Main Index / Blog Archive Fallback Template
 *
 * @package TrungTamNguVan
 */

get_header();
?>

<main class="w-full pt-28 pb-20 bg-surface min-h-[70vh]">
	<div class="max-w-[1200px] mx-auto px-margin">
		<div class="mb-space-xl">
			<span class="font-label-md text-label-md text-secondary uppercase block mb-space-xs">Góc Văn Học &amp; Tin Tức</span>
			<h1 class="font-headline-lg text-headline-lg text-primary">
				<?php
				if ( is_archive() ) {
					the_archive_title();
				} elseif ( is_search() ) {
					printf( 'Kết quả tìm kiếm: %s', esc_html( get_search_query() ) );
				} else {
					echo 'Bài viết & Tài liệu Ngữ Văn';
				}
				?>
			</h1>
		</div>

		<?php if ( have_posts() ) : ?>
			<div class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
				<?php
				while ( have_posts() ) :
					the_post();
					?>
					<article id="post-<?php the_ID(); ?>" <?php post_class( 'bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between' ); ?>>
						<div>
							<?php if ( has_post_thumbnail() ) : ?>
								<a href="<?php the_permalink(); ?>" class="block overflow-hidden h-52">
									<?php the_post_thumbnail( 'medium_large', array( 'class' => 'w-full h-full object-cover' ) ); ?>
								</a>
							<?php endif; ?>
							<div class="p-space-lg flex flex-col gap-space-sm">
								<span class="font-label-sm text-label-sm text-secondary"><?php echo esc_html( get_the_date() ); ?></span>
								<h2 class="font-headline-sm text-headline-sm text-primary">
									<a href="<?php the_permalink(); ?>" class="hover:text-secondary transition-colors"><?php the_title(); ?></a>
								</h2>
								<div class="font-body-sm text-body-sm text-on-surface-variant">
									<?php the_excerpt(); ?>
								</div>
							</div>
						</div>
						<div class="px-space-lg pb-space-lg">
							<a href="<?php the_permalink(); ?>" class="inline-flex items-center gap-space-xs font-label-md text-label-md text-primary hover:text-secondary transition-colors">
								<span>Đọc tiếp</span>
								<span class="material-symbols-outlined text-[16px]">arrow_forward</span>
							</a>
						</div>
					</article>
				<?php endwhile; ?>
			</div>

			<div class="mt-space-xl">
				<?php the_posts_pagination(); ?>
			</div>
		<?php else : ?>
			<div class="bg-surface-container-low rounded-xl p-space-xl text-center">
				<p class="font-body-lg text-body-lg text-on-surface-variant">Chưa có bài viết nào được đăng.</p>
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="inline-block mt-space-md bg-primary text-on-primary px-space-lg py-space-sm rounded-lg font-label-lg text-label-lg">Quay về trang chủ</a>
			</div>
		<?php endif; ?>
	</div>
</main>

<?php
get_footer();
