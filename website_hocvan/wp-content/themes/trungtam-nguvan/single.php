<?php
/**
 * Single Post & Page Template
 *
 * @package TrungTamNguVan
 */

get_header();
?>

<main class="w-full pt-28 pb-20 bg-surface min-h-[70vh]">
	<div class="max-w-[840px] mx-auto px-margin">
		<?php
		while ( have_posts() ) :
			the_post();
			?>
			<article id="post-<?php the_ID(); ?>" <?php post_class( 'bg-surface-container-lowest rounded-xl p-space-xl shadow-sm' ); ?>>
				<header class="mb-space-lg pb-space-md border-b border-outline-variant/40">
					<div class="font-label-sm text-label-sm text-secondary uppercase mb-space-xs">
						<?php echo esc_html( get_the_date() ); ?>
					</div>
					<h1 class="font-headline-lg text-headline-lg text-primary">
						<?php the_title(); ?>
					</h1>
				</header>

				<?php if ( has_post_thumbnail() ) : ?>
					<div class="mb-space-lg rounded-xl overflow-hidden">
						<?php the_post_thumbnail( 'large', array( 'class' => 'w-full h-auto object-cover' ) ); ?>
					</div>
				<?php endif; ?>

				<div class="prose max-w-none font-body-md text-body-md text-on-surface space-y-space-md leading-relaxed">
					<?php the_content(); ?>
				</div>

				<div class="mt-space-xl pt-space-md border-t border-outline-variant/40">
					<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary hover:text-secondary transition-colors">
						<span class="material-symbols-outlined text-[18px]">arrow_back</span>
						<span>Quay lại Trang chủ</span>
					</a>
				</div>
			</article>
		<?php endwhile; ?>
	</div>
</main>

<?php
get_footer();
