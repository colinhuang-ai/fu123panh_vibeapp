<?php
/**
 * Trung Tâm Ngữ Văn Theme Functions and Definitions
 *
 * @package TrungTamNguVan
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'TTNV_VERSION', '1.0.0' );

/**
 * 1. Theme Setup
 */
function ttnv_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support(
		'custom-logo',
		array(
			'height'      => 64,
			'width'       => 200,
			'flex-height' => true,
			'flex-width'  => true,
		)
	);
	add_theme_support(
		'html5',
		array(
			'search-form',
			'comment-form',
			'comment-list',
			'gallery',
			'caption',
			'style',
			'script',
		)
	);

	register_nav_menus(
		array(
			'primary' => __( 'Menu Chính (Header)', 'trungtam-nguvan' ),
			'footer'  => __( 'Liên kết nhanh (Footer)', 'trungtam-nguvan' ),
		)
	);
}
add_action( 'after_setup_theme', 'ttnv_setup' );

/**
 * 2. Enqueue Fonts, Tailwind & Main Styles
 */
function ttnv_enqueue_assets() {
	wp_enqueue_style(
		'ttnv-google-fonts',
		'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap',
		array(),
		null
	);

	wp_enqueue_style(
		'ttnv-material-symbols',
		'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap',
		array(),
		null
	);

	wp_enqueue_style( 'ttnv-style', get_stylesheet_uri(), array(), TTNV_VERSION );

	wp_enqueue_script(
		'tailwindcss',
		'https://cdn.tailwindcss.com',
		array(),
		null,
		false
	);

	$tailwind_config = 'tailwind.config = {
		darkMode: "class",
		theme: {
			extend: {
				colors: {
					"on-secondary-container": "#772f18",
					"on-tertiary-fixed-variant": "#623f18",
					"primary-fixed": "#c6ebdc",
					"surface-variant": "#e5e2dd",
					"surface-tint": "#44655a",
					"on-primary-fixed-variant": "#2c4d42",
					"inverse-on-surface": "#f3f0eb",
					"surface-dim": "#dcdad5",
					"on-error": "#ffffff",
					"inverse-surface": "#31302d",
					"surface": "#fcf9f4",
					"on-error-container": "#93000a",
					"secondary": "#97472e",
					"error": "#ba1a1a",
					"on-secondary-fixed": "#3a0a00",
					"on-tertiary-fixed": "#2c1600",
					"outline": "#717975",
					"on-background": "#1c1c19",
					"on-tertiary-container": "#c99a6a",
					"surface-container-low": "#f6f3ee",
					"outline-variant": "#c1c8c4",
					"inverse-primary": "#aacec0",
					"tertiary-container": "#53320b",
					"surface-container-highest": "#e5e2dd",
					"on-primary-container": "#87aa9d",
					"primary-fixed-dim": "#aacec0",
					"on-secondary-fixed-variant": "#793019",
					"secondary-container": "#fe997a",
					"error-container": "#ffdad6",
					"on-surface-variant": "#414845",
					"background": "#fcf9f4",
					"surface-bright": "#fcf9f4",
					"primary-container": "#1e3f35",
					"surface-container-high": "#ebe8e3",
					"on-tertiary": "#ffffff",
					"primary": "#052920",
					"on-surface": "#1c1c19",
					"secondary-fixed-dim": "#ffb59f",
					"on-primary-fixed": "#002018",
					"tertiary-fixed": "#ffdcbd",
					"surface-container-lowest": "#ffffff",
					"on-primary": "#ffffff",
					"surface-container": "#f0ede9",
					"tertiary-fixed-dim": "#f0bd8b",
					"on-secondary": "#ffffff",
					"tertiary": "#381d00",
					"secondary-fixed": "#ffdbd0"
				},
				borderRadius: {
					"DEFAULT": "0.125rem",
					"lg": "0.25rem",
					"xl": "0.5rem",
					"full": "0.75rem"
				},
				spacing: {
					"margin": "1.5rem",
					"space-xs": "0.25rem",
					"space-md": "1rem",
					"gutter": "1.5rem",
					"space-xl": "2.5rem",
					"space-sm": "0.5rem",
					"space-lg": "1.5rem"
				},
				fontFamily: {
					"headline-xl": ["Newsreader", "serif"],
					"headline-sm": ["Newsreader", "serif"],
					"label-lg": ["Be Vietnam Pro", "sans-serif"],
					"label-md": ["Be Vietnam Pro", "sans-serif"],
					"body-lg": ["Be Vietnam Pro", "sans-serif"],
					"body-sm": ["Be Vietnam Pro", "sans-serif"],
					"headline-lg-mobile": ["Newsreader", "serif"],
					"headline-xl-mobile": ["Newsreader", "serif"],
					"headline-lg": ["Newsreader", "serif"],
					"label-sm": ["Be Vietnam Pro", "sans-serif"],
					"headline-md": ["Newsreader", "serif"],
					"body-md": ["Be Vietnam Pro", "sans-serif"]
				},
				fontSize: {
					"headline-xl": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "600"}],
					"headline-sm": ["22px", {"lineHeight": "30px", "fontWeight": "500"}],
					"label-lg": ["14px", {"lineHeight": "20px", "letterSpacing": "0.01em", "fontWeight": "600"}],
					"label-md": ["12px", {"lineHeight": "16px", "letterSpacing": "0.02em", "fontWeight": "600"}],
					"body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
					"body-sm": ["14px", {"lineHeight": "22px", "fontWeight": "400"}],
					"headline-lg-mobile": ["28px", {"lineHeight": "36px", "letterSpacing": "-0.01em", "fontWeight": "600"}],
					"headline-xl-mobile": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.015em", "fontWeight": "600"}],
					"headline-lg": ["36px", {"lineHeight": "44px", "letterSpacing": "-0.015em", "fontWeight": "600"}],
					"label-sm": ["11px", {"lineHeight": "14px", "letterSpacing": "0.03em", "fontWeight": "500"}],
					"headline-md": ["28px", {"lineHeight": "36px", "letterSpacing": "-0.01em", "fontWeight": "500"}],
					"body-md": ["16px", {"lineHeight": "26px", "fontWeight": "400"}]
				}
			}
		}
	};';

	wp_add_inline_script( 'tailwindcss', $tailwind_config, 'after' );
}
add_action( 'wp_enqueue_scripts', 'ttnv_enqueue_assets' );

/**
 * 3. Register Custom Post Types
 */
function ttnv_register_cpts() {
	// 3.1 Khóa học (Courses 6-9)
	register_post_type(
		'khoa_hoc',
		array(
			'labels'       => array(
				'name'               => 'Khóa học 6–9',
				'singular_name'      => 'Khóa học',
				'add_new'            => 'Thêm khóa học',
				'add_new_item'       => 'Thêm khóa học mới',
				'edit_item'          => 'Chỉnh sửa khóa học',
				'all_items'          => 'Tất cả khóa học',
			),
			'public'       => true,
			'has_archive'  => false,
			'menu_icon'    => 'dashicons-welcome-learn-more',
			'supports'     => array( 'title', 'editor', 'page-attributes' ),
			'show_in_rest' => true,
		)
	);

	// 3.2 Phương pháp giảng dạy (Teaching Methods)
	register_post_type(
		'phuong_phap',
		array(
			'labels'       => array(
				'name'               => 'Phương pháp học',
				'singular_name'      => 'Phương pháp',
				'add_new'            => 'Thêm phương pháp',
				'add_new_item'       => 'Thêm phương pháp mới',
				'edit_item'          => 'Chỉnh sửa phương pháp',
				'all_items'          => 'Tất cả phương pháp',
			),
			'public'       => true,
			'has_archive'  => false,
			'menu_icon'    => 'dashicons-lightbulb',
			'supports'     => array( 'title', 'editor', 'page-attributes' ),
			'show_in_rest' => true,
		)
	);

	// 3.3 Thành tích học viên (Student Achievements)
	register_post_type(
		'thanh_tich',
		array(
			'labels'       => array(
				'name'               => 'Bảng vàng Thành tích',
				'singular_name'      => 'Thành tích học viên',
				'add_new'            => 'Thêm gương mặt mới',
				'add_new_item'       => 'Thêm thành tích học viên',
				'edit_item'          => 'Chỉnh sửa thành tích',
				'all_items'          => 'Tất cả thành tích',
			),
			'public'       => true,
			'has_archive'  => false,
			'menu_icon'    => 'dashicons-awards',
			'supports'     => array( 'title', 'editor', 'thumbnail', 'page-attributes' ),
			'show_in_rest' => true,
		)
	);

	// 3.4 Giáo viên (Teachers)
	register_post_type(
		'giao_vien',
		array(
			'labels'       => array(
				'name'               => 'Đội ngũ Giáo viên',
				'singular_name'      => 'Giáo viên',
				'add_new'            => 'Thêm giáo viên',
				'add_new_item'       => 'Thêm giáo viên mới',
				'edit_item'          => 'Chỉnh sửa giáo viên',
				'all_items'          => 'Tất cả giáo viên',
			),
			'public'       => true,
			'has_archive'  => false,
			'menu_icon'    => 'dashicons-groups',
			'supports'     => array( 'title', 'editor', 'thumbnail', 'page-attributes' ),
			'show_in_rest' => true,
		)
	);

	// 3.5 Đăng ký tư vấn (Consultation Submissions)
	register_post_type(
		'dang_ky_tu_van',
		array(
			'labels'       => array(
				'name'               => 'Đăng ký tư vấn',
				'singular_name'      => 'Phiếu đăng ký',
				'edit_item'          => 'Chi tiết phiếu đăng ký',
				'all_items'          => 'Danh sách đăng ký',
				'search_items'       => 'Tìm phiếu đăng ký',
			),
			'public'       => false,
			'show_ui'      => true,
			'menu_icon'    => 'dashicons-email-alt',
			'supports'     => array( 'title' ),
			'capabilities' => array(
				'create_posts' => 'do_not_allow',
			),
			'map_meta_cap' => true,
		)
	);
}
add_action( 'init', 'ttnv_register_cpts' );

/**
 * 4. Add Meta Boxes for Custom Post Types
 */
function ttnv_add_meta_boxes() {
	add_meta_box( 'ttnv_khoa_hoc_meta', 'Thông tin chi tiết Khóa học', 'ttnv_khoa_hoc_meta_cb', 'khoa_hoc', 'normal', 'high' );
	add_meta_box( 'ttnv_phuong_phap_meta', 'Cấu hình hiển thị Phương pháp', 'ttnv_phuong_phap_meta_cb', 'phuong_phap', 'normal', 'high' );
	add_meta_box( 'ttnv_thanh_tich_meta', 'Thông tin Học viên & Giải thưởng', 'ttnv_thanh_tich_meta_cb', 'thanh_tich', 'normal', 'high' );
	add_meta_box( 'ttnv_giao_vien_meta', 'Thông tin Học vị & Chức danh', 'ttnv_giao_vien_meta_cb', 'giao_vien', 'normal', 'high' );
	add_meta_box( 'ttnv_dang_ky_meta', 'Chi tiết Phiếu đăng ký tư vấn', 'ttnv_dang_ky_meta_cb', 'dang_ky_tu_van', 'normal', 'high' );
}
add_action( 'add_meta_boxes', 'ttnv_add_meta_boxes' );

function ttnv_khoa_hoc_meta_cb( $post ) {
	wp_nonce_field( 'ttnv_save_meta', 'ttnv_meta_nonce' );
	$grade_badge        = get_post_meta( $post->ID, '_ttnv_grade_badge', true );
	$is_featured        = get_post_meta( $post->ID, '_ttnv_is_featured', true );
	$icon_name          = get_post_meta( $post->ID, '_ttnv_icon_name', true );
	$highlights         = get_post_meta( $post->ID, '_ttnv_highlights', true );
	$schedule_info      = get_post_meta( $post->ID, '_ttnv_schedule_info', true );
	$duration_detail    = get_post_meta( $post->ID, '_ttnv_duration_detail', true );
	$target_audience    = get_post_meta( $post->ID, '_ttnv_target_audience', true );
	$learning_outcomes  = get_post_meta( $post->ID, '_ttnv_learning_outcomes', true );
	$curriculum_modules = get_post_meta( $post->ID, '_ttnv_curriculum_modules', true );
	$literary_quote     = get_post_meta( $post->ID, '_ttnv_literary_quote', true );
	?>
	<table class="form-table">
		<tr>
			<th><label for="ttnv_grade_badge">Nhãn khối lớp (Badge)</label></th>
			<td><input type="text" id="ttnv_grade_badge" name="ttnv_grade_badge" value="<?php echo esc_attr( $grade_badge ); ?>" class="regular-text" placeholder="VD: Lớp 6 hoặc Lớp 9 • Trọng điểm" /></td>
		</tr>
		<tr>
			<th><label for="ttnv_is_featured">Nổi bật (Màu cam đất)</label></th>
			<td>
				<label>
					<input type="checkbox" id="ttnv_is_featured" name="ttnv_is_featured" value="1" <?php checked( $is_featured, '1' ); ?> />
					Đánh dấu là khóa học trọng điểm (hiển thị badge màu Terracotta như Lớp 9)
				</label>
			</td>
		</tr>
		<tr>
			<th><label for="ttnv_icon_name">Tên Material Icon</label></th>
			<td><input type="text" id="ttnv_icon_name" name="ttnv_icon_name" value="<?php echo esc_attr( $icon_name ); ?>" class="regular-text" placeholder="menu_book, psychology, edit_note, workspace_premium" /></td>
		</tr>
		<tr>
			<th><label for="ttnv_highlights">Điểm nổi bật ở thẻ Trang chủ (Mỗi dòng 1 ý)</label></th>
			<td>
				<textarea id="ttnv_highlights" name="ttnv_highlights" rows="3" class="large-text" placeholder="Mở rộng vốn từ vựng & hình ảnh&#10;Viết đoạn văn miêu tả, kể chuyện sáng tạo"><?php echo esc_textarea( $highlights ); ?></textarea>
			</td>
		</tr>
		<tr>
			<th><label for="ttnv_schedule_info">Thông tin lịch học & sĩ số (Ngắn)</label></th>
			<td><input type="text" id="ttnv_schedule_info" name="ttnv_schedule_info" value="<?php echo esc_attr( $schedule_info ); ?>" class="regular-text" placeholder="2 buổi/tuần • Sĩ số 10–12 HS" /></td>
		</tr>
		<tr>
			<th><label for="ttnv_duration_detail">Thời lượng & Hình thức học (Trang chi tiết)</label></th>
			<td><input type="text" id="ttnv_duration_detail" name="ttnv_duration_detail" value="<?php echo esc_attr( $duration_detail ); ?>" class="large-text" placeholder="90–120 phút/buổi • Học trực tiếp tại Văn Miếu hoặc Online tương tác" /></td>
		</tr>
		<tr>
			<th><label for="ttnv_literary_quote">Trích dẫn văn học chủ đề</label></th>
			<td><input type="text" id="ttnv_literary_quote" name="ttnv_literary_quote" value="<?php echo esc_attr( $literary_quote ); ?>" class="large-text" placeholder="“Mỗi trang văn là một cánh cửa mở ra thế giới của lòng nhân ái và trí tưởng tượng.”" /></td>
		</tr>
		<tr>
			<th><label for="ttnv_target_audience">Đối tượng học sinh phù hợp (Mỗi dòng 1 đối tượng)</label></th>
			<td>
				<textarea id="ttnv_target_audience" name="ttnv_target_audience" rows="3" class="large-text" placeholder="Để trống sẽ tự động hiển thị nội dung chuẩn theo khối lớp"><?php echo esc_textarea( $target_audience ); ?></textarea>
			</td>
		</tr>
		<tr>
			<th><label for="ttnv_learning_outcomes">Mục tiêu đầu ra sau khóa học (Mỗi dòng 1 mục tiêu)</label></th>
			<td>
				<textarea id="ttnv_learning_outcomes" name="ttnv_learning_outcomes" rows="4" class="large-text" placeholder="Để trống sẽ tự động hiển thị nội dung chuẩn theo khối lớp"><?php echo esc_textarea( $learning_outcomes ); ?></textarea>
			</td>
		</tr>
		<tr>
			<th><label for="ttnv_curriculum_modules">Đề cương chuyên đề (Định dạng: Tên chuyên đề | Số buổi | Nội dung chi tiết)</label></th>
			<td>
				<textarea id="ttnv_curriculum_modules" name="ttnv_curriculum_modules" rows="6" class="large-text" placeholder="Chuyên đề 1: Đọc hiểu văn bản | 8 buổi | Phương pháp đọc sâu và ghi chép sơ đồ tư duy...&#10;(Để trống sẽ hiển thị đề cương mẫu chi tiết của khối lớp)"><?php echo esc_textarea( $curriculum_modules ); ?></textarea>
			</td>
		</tr>
	</table>
	<?php
}

function ttnv_phuong_phap_meta_cb( $post ) {
	wp_nonce_field( 'ttnv_save_meta', 'ttnv_meta_nonce' );
	$icon_name   = get_post_meta( $post->ID, '_ttnv_icon_name', true );
	$color_theme = get_post_meta( $post->ID, '_ttnv_color_theme', true );
	?>
	<table class="form-table">
		<tr>
			<th><label for="ttnv_icon_name">Tên Material Icon</label></th>
			<td><input type="text" id="ttnv_icon_name" name="ttnv_icon_name" value="<?php echo esc_attr( $icon_name ); ?>" class="regular-text" placeholder="account_tree, forum, auto_stories, person_search" /></td>
		</tr>
		<tr>
			<th><label for="ttnv_color_theme">Màu nền Icon</label></th>
			<td>
				<select id="ttnv_color_theme" name="ttnv_color_theme">
					<option value="primary" <?php selected( $color_theme, 'primary' ); ?>>Xanh rừng đậm (Primary)</option>
					<option value="secondary" <?php selected( $color_theme, 'secondary' ); ?>>Cam đất ấm (Secondary)</option>
				</select>
			</td>
		</tr>
	</table>
	<?php
}

function ttnv_thanh_tich_meta_cb( $post ) {
	wp_nonce_field( 'ttnv_save_meta', 'ttnv_meta_nonce' );
	$award_badge     = get_post_meta( $post->ID, '_ttnv_award_badge', true );
	$school_class    = get_post_meta( $post->ID, '_ttnv_school_class', true );
	$sub_achievement = get_post_meta( $post->ID, '_ttnv_sub_achievement', true );
	$avatar_url      = get_post_meta( $post->ID, '_ttnv_avatar_url', true );
	?>
	<table class="form-table">
		<tr>
			<th><label for="ttnv_award_badge">Danh hiệu / Giải thưởng chính</label></th>
			<td><input type="text" id="ttnv_award_badge" name="ttnv_award_badge" value="<?php echo esc_attr( $award_badge ); ?>" class="regular-text" placeholder="VD: Giải Nhất Thành phố" /></td>
		</tr>
		<tr>
			<th><label for="ttnv_school_class">Lớp & Trường THCS</label></th>
			<td><input type="text" id="ttnv_school_class" name="ttnv_school_class" value="<?php echo esc_attr( $school_class ); ?>" class="regular-text" placeholder="VD: Lớp 9A1 • THCS Trưng Vương" /></td>
		</tr>
		<tr>
			<th><label for="ttnv_sub_achievement">Thành tích bổ sung (Chân thẻ)</label></th>
			<td><input type="text" id="ttnv_sub_achievement" name="ttnv_sub_achievement" value="<?php echo esc_attr( $sub_achievement ); ?>" class="regular-text" placeholder="VD: Đỗ Chuyên Văn THPT Chu Văn An" /></td>
		</tr>
		<tr>
			<th><label for="ttnv_avatar_url">URL Ảnh đại diện (nếu không dùng Ảnh đại diện WP)</label></th>
			<td><input type="url" id="ttnv_avatar_url" name="ttnv_avatar_url" value="<?php echo esc_attr( $avatar_url ); ?>" class="large-text" /></td>
		</tr>
	</table>
	<?php
}

function ttnv_giao_vien_meta_cb( $post ) {
	wp_nonce_field( 'ttnv_save_meta', 'ttnv_meta_nonce' );
	$degree_badge = get_post_meta( $post->ID, '_ttnv_degree_badge', true );
	$role_title   = get_post_meta( $post->ID, '_ttnv_role_title', true );
	$avatar_url   = get_post_meta( $post->ID, '_ttnv_avatar_url', true );
	?>
	<table class="form-table">
		<tr>
			<th><label for="ttnv_degree_badge">Học vị & Số năm kinh nghiệm</label></th>
			<td><input type="text" id="ttnv_degree_badge" name="ttnv_degree_badge" value="<?php echo esc_attr( $degree_badge ); ?>" class="regular-text" placeholder="VD: Thạc sĩ Ngữ văn • 14 năm KN" /></td>
		</tr>
		<tr>
			<th><label for="ttnv_role_title">Chức danh / Chuyên môn</label></th>
			<td><input type="text" id="ttnv_role_title" name="ttnv_role_title" value="<?php echo esc_attr( $role_title ); ?>" class="regular-text" placeholder="VD: Giáo viên giỏi cấp Thành phố" /></td>
		</tr>
		<tr>
			<th><label for="ttnv_avatar_url">URL Ảnh chân dung (nếu không dùng Ảnh đại diện WP)</label></th>
			<td><input type="url" id="ttnv_avatar_url" name="ttnv_avatar_url" value="<?php echo esc_attr( $avatar_url ); ?>" class="large-text" /></td>
		</tr>
	</table>
	<?php
}

function ttnv_dang_ky_meta_cb( $post ) {
	wp_nonce_field( 'ttnv_save_meta', 'ttnv_meta_nonce' );
	$parent_name  = get_post_meta( $post->ID, '_ttnv_parent_name', true );
	$phone        = get_post_meta( $post->ID, '_ttnv_phone', true );
	$grade        = get_post_meta( $post->ID, '_ttnv_grade', true );
	$note         = get_post_meta( $post->ID, '_ttnv_note', true );
	$status       = get_post_meta( $post->ID, '_ttnv_status', true ) ?: 'new';
	?>
	<table class="form-table">
		<tr>
			<th>Họ tên Phụ huynh / Học sinh</th>
			<td><strong><?php echo esc_html( $parent_name ); ?></strong></td>
		</tr>
		<tr>
			<th>Số điện thoại</th>
			<td><a href="tel:<?php echo esc_attr( $phone ); ?>"><strong><?php echo esc_html( $phone ); ?></strong></a></td>
		</tr>
		<tr>
			<th>Khối lớp đăng ký</th>
			<td><?php echo esc_html( $grade ); ?></td>
		</tr>
		<tr>
			<th>Nội dung cần tư vấn</th>
			<td><p style="white-space: pre-wrap; background:#f6f3ee; padding:12px; border-radius:6px;"><?php echo esc_html( $note ?: '(Không có ghi chú)' ); ?></p></td>
		</tr>
		<tr>
			<th><label for="ttnv_status">Trạng thái xử lý</label></th>
			<td>
				<select id="ttnv_status" name="ttnv_status">
					<option value="new" <?php selected( $status, 'new' ); ?>>Mới nhận (Chưa liên hệ)</option>
					<option value="contacted" <?php selected( $status, 'contacted' ); ?>>Đã liên hệ tư vấn</option>
					<option value="enrolled" <?php selected( $status, 'enrolled' ); ?>>Đã xếp lớp học thử</option>
				</select>
			</td>
		</tr>
	</table>
	<?php
}

/**
 * Save Meta Box Data
 */
function ttnv_save_meta_data( $post_id ) {
	if ( ! isset( $_POST['ttnv_meta_nonce'] ) || ! wp_verify_nonce( $_POST['ttnv_meta_nonce'], 'ttnv_save_meta' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}

	$text_fields = array(
		'ttnv_grade_badge'     => '_ttnv_grade_badge',
		'ttnv_icon_name'       => '_ttnv_icon_name',
		'ttnv_schedule_info'   => '_ttnv_schedule_info',
		'ttnv_duration_detail' => '_ttnv_duration_detail',
		'ttnv_literary_quote'  => '_ttnv_literary_quote',
		'ttnv_color_theme'     => '_ttnv_color_theme',
		'ttnv_award_badge'     => '_ttnv_award_badge',
		'ttnv_school_class'    => '_ttnv_school_class',
		'ttnv_sub_achievement' => '_ttnv_sub_achievement',
		'ttnv_degree_badge'    => '_ttnv_degree_badge',
		'ttnv_role_title'      => '_ttnv_role_title',
		'ttnv_status'          => '_ttnv_status',
	);

	foreach ( $text_fields as $input_name => $meta_key ) {
		if ( isset( $_POST[ $input_name ] ) ) {
			update_post_meta( $post_id, $meta_key, sanitize_text_field( wp_unslash( $_POST[ $input_name ] ) ) );
		}
	}

	$textarea_fields = array(
		'ttnv_highlights'         => '_ttnv_highlights',
		'ttnv_target_audience'    => '_ttnv_target_audience',
		'ttnv_learning_outcomes'  => '_ttnv_learning_outcomes',
		'ttnv_curriculum_modules' => '_ttnv_curriculum_modules',
	);

	foreach ( $textarea_fields as $input_name => $meta_key ) {
		if ( isset( $_POST[ $input_name ] ) ) {
			update_post_meta( $post_id, $meta_key, sanitize_textarea_field( wp_unslash( $_POST[ $input_name ] ) ) );
		}
	}

	if ( isset( $_POST['ttnv_avatar_url'] ) ) {
		update_post_meta( $post_id, '_ttnv_avatar_url', esc_url_raw( wp_unslash( $_POST['ttnv_avatar_url'] ) ) );
	}

	if ( get_post_type( $post_id ) === 'khoa_hoc' ) {
		$is_featured = isset( $_POST['ttnv_is_featured'] ) ? '1' : '0';
		update_post_meta( $post_id, '_ttnv_is_featured', $is_featured );
	}

	// Sync status change back to custom MySQL table wp_dang_ky_tu_van
	if ( get_post_type( $post_id ) === 'dang_ky_tu_van' && isset( $_POST['ttnv_status'] ) ) {
		global $wpdb;
		$table_name = $wpdb->prefix . 'dang_ky_tu_van';
		$new_status = sanitize_text_field( wp_unslash( $_POST['ttnv_status'] ) );
		$wpdb->update(
			$table_name,
			array( 'trang_thai' => $new_status ),
			array( 'post_id' => $post_id ),
			array( '%s' ),
			array( '%d' )
		);
	}
}
add_action( 'save_post', 'ttnv_save_meta_data' );

/**
 * 4.5 Create Dedicated MySQL Table `wp_dang_ky_tu_van` for Form Submissions
 */
function ttnv_ensure_consultation_table() {
	global $wpdb;
	$table_name      = $wpdb->prefix . 'dang_ky_tu_van';
	$charset_collate = $wpdb->get_charset_collate();

	if ( get_option( 'ttnv_db_table_version' ) !== '1.0' || $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $table_name ) ) !== $table_name ) {
		require_once ABSPATH . 'wp-admin/includes/upgrade.php';
		$sql = "CREATE TABLE $table_name (
			id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
			post_id bigint(20) unsigned DEFAULT 0,
			ho_ten varchar(255) NOT NULL,
			so_dien_thoai varchar(50) NOT NULL,
			khoi_lop_ma varchar(50) NOT NULL,
			khoi_lop_ten varchar(255) NOT NULL,
			noi_dung text DEFAULT NULL,
			trang_thai varchar(50) NOT NULL DEFAULT 'new',
			nguon_trang varchar(500) DEFAULT NULL,
			ip_address varchar(100) DEFAULT NULL,
			created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
			PRIMARY KEY  (id),
			KEY post_id (post_id),
			KEY trang_thai (trang_thai),
			KEY created_at (created_at)
		) $charset_collate;";
		dbDelta( $sql );
		update_option( 'ttnv_db_table_version', '1.0' );
	}
}
add_action( 'init', 'ttnv_ensure_consultation_table', 5 );

/**
 * Core Helper: Save a consultation form submission into BOTH:
 * 1) Custom MySQL table `wp_dang_ky_tu_van`
 * 2) WordPress Custom Post Type `dang_ky_tu_van`
 */
function ttnv_save_consultation_to_db( $parent_name, $phone, $grade, $note = '', $source_url = '' ) {
	global $wpdb;
	ttnv_ensure_consultation_table();

	$grade_labels = array(
		'lop-6' => 'Lớp 6 – Xây dựng nền tảng & Cảm thụ',
		'lop-7' => 'Lớp 7 – Phát triển tư duy nghị luận',
		'lop-8' => 'Lớp 8 – Bứt phá kỹ năng viết & Phân tích',
		'lop-9' => 'Lớp 9 – Luyện thi vào 10 & Học sinh giỏi',
	);
	$grade_display = isset( $grade_labels[ $grade ] ) ? $grade_labels[ $grade ] : $grade;

	// 1. Insert into WordPress CPT `dang_ky_tu_van`
	$post_id = wp_insert_post(
		array(
			'post_type'   => 'dang_ky_tu_van',
			'post_title'  => $parent_name . ' (' . $phone . ')',
			'post_status' => 'publish',
		)
	);
	if ( is_wp_error( $post_id ) ) {
		$post_id = 0;
	} else {
		update_post_meta( $post_id, '_ttnv_parent_name', $parent_name );
		update_post_meta( $post_id, '_ttnv_phone', $phone );
		update_post_meta( $post_id, '_ttnv_grade', $grade_display );
		update_post_meta( $post_id, '_ttnv_note', $note );
		update_post_meta( $post_id, '_ttnv_status', 'new' );
	}

	// 2. Insert into dedicated MySQL table `wp_dang_ky_tu_van`
	$table_name = $wpdb->prefix . 'dang_ky_tu_van';
	$ip_address = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	if ( empty( $source_url ) && isset( $_SERVER['HTTP_REFERER'] ) ) {
		$source_url = esc_url_raw( wp_unslash( $_SERVER['HTTP_REFERER'] ) );
	}

	$inserted = $wpdb->insert(
		$table_name,
		array(
			'post_id'       => $post_id,
			'ho_ten'        => $parent_name,
			'so_dien_thoai' => $phone,
			'khoi_lop_ma'   => $grade,
			'khoi_lop_ten'  => $grade_display,
			'noi_dung'      => $note,
			'trang_thai'    => 'new',
			'nguon_trang'   => $source_url,
			'ip_address'    => $ip_address,
			'created_at'    => current_time( 'mysql' ),
		),
		array( '%d', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s' )
	);

	$db_id = $inserted ? (int) $wpdb->insert_id : 0;
	if ( $post_id && $db_id ) {
		update_post_meta( $post_id, '_ttnv_db_id', $db_id );
	}

	return array(
		'db_id'   => $db_id,
		'post_id' => $post_id,
	);
}

/**
 * Custom Columns for Consultation Submissions in WP Admin
 */
function ttnv_dang_ky_columns( $columns ) {
	return array(
		'cb'          => $columns['cb'],
		'db_id'       => 'Mã DB',
		'title'       => 'Họ tên Phụ huynh / HS',
		'phone'       => 'Số điện thoại',
		'grade'       => 'Khối lớp',
		'note'        => 'Ghi chú tư vấn',
		'status'      => 'Trạng thái',
		'date'        => 'Thời gian gửi',
	);
}
add_filter( 'manage_dang_ky_tu_van_posts_columns', 'ttnv_dang_ky_columns' );

function ttnv_dang_ky_custom_column( $column, $post_id ) {
	switch ( $column ) {
		case 'db_id':
			$db_id = get_post_meta( $post_id, '_ttnv_db_id', true );
			echo $db_id ? '<code>#' . esc_html( $db_id ) . '</code>' : '—';
			break;
		case 'phone':
			echo esc_html( get_post_meta( $post_id, '_ttnv_phone', true ) );
			break;
		case 'grade':
			echo esc_html( get_post_meta( $post_id, '_ttnv_grade', true ) );
			break;
		case 'note':
			echo esc_html( wp_trim_words( get_post_meta( $post_id, '_ttnv_note', true ), 12 ) );
			break;
		case 'status':
			$status = get_post_meta( $post_id, '_ttnv_status', true ) ?: 'new';
			$labels = array(
				'new'       => '<span style="background:#ffdad6;color:#93000a;padding:3px 8px;border-radius:4px;font-weight:600;">Mới nhận</span>',
				'contacted' => '<span style="background:#ffdcbd;color:#2c1600;padding:3px 8px;border-radius:4px;font-weight:600;">Đã liên hệ</span>',
				'enrolled'  => '<span style="background:#c6ebdc;color:#002018;padding:3px 8px;border-radius:4px;font-weight:600;">Đã xếp lớp</span>',
			);
			echo isset( $labels[ $status ] ) ? $labels[ $status ] : $labels['new'];
			break;
	}
}
add_action( 'manage_dang_ky_tu_van_posts_custom_column', 'ttnv_dang_ky_custom_column', 10, 2 );

/**
 * 5. AJAX & REST API Handlers for Front-end Consultation Registration Form
 */
function ttnv_handle_consultation_submit() {
	$parent_name = isset( $_POST['parent_name'] ) ? sanitize_text_field( wp_unslash( $_POST['parent_name'] ) ) : '';
	$phone       = isset( $_POST['phone_number'] ) ? sanitize_text_field( wp_unslash( $_POST['phone_number'] ) ) : '';
	$grade       = isset( $_POST['grade_select'] ) ? sanitize_text_field( wp_unslash( $_POST['grade_select'] ) ) : '';
	$note        = isset( $_POST['consult_note'] ) ? sanitize_textarea_field( wp_unslash( $_POST['consult_note'] ) ) : '';
	$source_url  = isset( $_POST['source_url'] ) ? esc_url_raw( wp_unslash( $_POST['source_url'] ) ) : '';

	if ( empty( $parent_name ) || empty( $phone ) || empty( $grade ) ) {
		wp_send_json_error( array( 'message' => 'Vui lòng điền đầy đủ họ tên, số điện thoại và khối lớp.' ) );
	}

	$saved = ttnv_save_consultation_to_db( $parent_name, $phone, $grade, $note, $source_url );

	if ( empty( $saved['db_id'] ) && empty( $saved['post_id'] ) ) {
		wp_send_json_error( array( 'message' => 'Có lỗi xảy ra khi lưu vào cơ sở dữ liệu. Vui lòng thử lại.' ) );
	}

	wp_send_json_success(
		array(
			'id'      => $saved['db_id'],
			'post_id' => $saved['post_id'],
			'message' => 'Cảm ơn Quý phụ huynh! Thông tin đăng ký (Mã #' . $saved['db_id'] . ') đã được lưu vào hệ thống. Trung tâm sẽ liên hệ tư vấn trong vòng 24 giờ.',
		)
	);
}
add_action( 'wp_ajax_ttnv_submit_consultation', 'ttnv_handle_consultation_submit' );
add_action( 'wp_ajax_nopriv_ttnv_submit_consultation', 'ttnv_handle_consultation_submit' );

/**
 * REST API Endpoint `/wp-json/ttnv/v1/consultation` (Supports JSON & FormData + CORS)
 */
function ttnv_register_rest_routes() {
	register_rest_route(
		'ttnv/v1',
		'/consultation',
		array(
			'methods'             => array( 'POST', 'OPTIONS' ),
			'callback'            => 'ttnv_rest_submit_consultation',
			'permission_callback' => '__return_true',
		)
	);
}
add_action( 'rest_api_init', 'ttnv_register_rest_routes' );

function ttnv_rest_submit_consultation( WP_REST_Request $request ) {
	header( 'Access-Control-Allow-Origin: *' );
	header( 'Access-Control-Allow-Methods: POST, OPTIONS' );
	header( 'Access-Control-Allow-Headers: Content-Type' );

	if ( 'OPTIONS' === $request->get_method() ) {
		return new WP_REST_Response( array( 'status' => 'ok' ), 200 );
	}

	$params      = $request->get_params();
	$parent_name = isset( $params['parent_name'] ) ? sanitize_text_field( $params['parent_name'] ) : '';
	$phone       = isset( $params['phone_number'] ) ? sanitize_text_field( $params['phone_number'] ) : '';
	$grade       = isset( $params['grade_select'] ) ? sanitize_text_field( $params['grade_select'] ) : '';
	$note        = isset( $params['consult_note'] ) ? sanitize_textarea_field( $params['consult_note'] ) : '';
	$source_url  = isset( $params['source_url'] ) ? esc_url_raw( $params['source_url'] ) : '';

	if ( empty( $parent_name ) || empty( $phone ) || empty( $grade ) ) {
		return new WP_REST_Response(
			array(
				'success' => false,
				'data'    => array( 'message' => 'Vui lòng điền đầy đủ họ tên, số điện thoại và khối lớp.' ),
			),
			400
		);
	}

	$saved = ttnv_save_consultation_to_db( $parent_name, $phone, $grade, $note, $source_url );

	return new WP_REST_Response(
		array(
			'success' => true,
			'data'    => array(
				'id'      => $saved['db_id'],
				'post_id' => $saved['post_id'],
				'message' => 'Cảm ơn Quý phụ huynh! Thông tin đăng ký (Mã #' . $saved['db_id'] . ') đã được lưu vào Database. Trung tâm sẽ liên hệ tư vấn trong vòng 24 giờ.',
			),
		),
		200
	);
}

/**
 * 5.5 Sub-menu Page in WP Admin: Direct MySQL Table `wp_dang_ky_tu_van` Viewer & CSV Export
 */
function ttnv_register_db_submenu() {
	add_submenu_page(
		'edit.php?post_type=dang_ky_tu_van',
		'Bảng dữ liệu Database (wp_dang_ky_tu_van)',
		'Bảng Database (MySQL)',
		'manage_options',
		'ttnv-db-registrations',
		'ttnv_render_db_registrations_page'
	);
}
add_action( 'admin_menu', 'ttnv_register_db_submenu' );

function ttnv_handle_csv_export_and_actions() {
	if ( ! is_admin() || ! current_user_can( 'manage_options' ) ) {
		return;
	}
	global $wpdb;
	$table_name = $wpdb->prefix . 'dang_ky_tu_van';

	// Quick status update from DB table page
	if ( isset( $_POST['ttnv_update_db_status'], $_POST['db_row_id'], $_POST['new_status'] ) && check_admin_referer( 'ttnv_db_action' ) ) {
		$row_id     = (int) $_POST['db_row_id'];
		$new_status = sanitize_text_field( wp_unslash( $_POST['new_status'] ) );
		$wpdb->update( $table_name, array( 'trang_thai' => $new_status ), array( 'id' => $row_id ), array( '%s' ), array( '%d' ) );
		$post_id = (int) $wpdb->get_var( $wpdb->prepare( "SELECT post_id FROM $table_name WHERE id = %d", $row_id ) );
		if ( $post_id ) {
			update_post_meta( $post_id, '_ttnv_status', $new_status );
		}
	}

	// CSV Export
	if ( isset( $_GET['page'], $_GET['export_csv'] ) && 'ttnv-db-registrations' === $_GET['page'] && '1' === $_GET['export_csv'] ) {
		check_admin_referer( 'ttnv_export_csv' );
		$rows = $wpdb->get_results( "SELECT * FROM $table_name ORDER BY created_at DESC", ARRAY_A );
		header( 'Content-Type: text/csv; charset=utf-8' );
		header( 'Content-Disposition: attachment; filename=dang-ky-tu-van-' . gmdate( 'Y-m-d' ) . '.csv' );
		$output = fopen( 'php://output', 'w' );
		fprintf( $output, chr( 0xEF ) . chr( 0xBB ) . chr( 0xBF ) ); // UTF-8 BOM for Excel
		fputcsv( $output, array( 'ID', 'Họ tên', 'Số điện thoại', 'Mã khối lớp', 'Tên khối lớp', 'Nội dung tư vấn', 'Trạng thái', 'Nguồn trang', ' Thời gian gửi' ) );
		foreach ( $rows as $r ) {
			fputcsv(
				$output,
				array(
					$r['id'],
					$r['ho_ten'],
					$r['so_dien_thoai'],
					$r['khoi_lop_ma'],
					$r['khoi_lop_ten'],
					$r['noi_dung'],
					$r['trang_thai'],
					$r['nguon_trang'],
					$r['created_at'],
				)
			);
		}
		fclose( $output );
		exit;
	}
}
add_action( 'admin_init', 'ttnv_handle_csv_export_and_actions' );

function ttnv_render_db_registrations_page() {
	global $wpdb;
	ttnv_ensure_consultation_table();
	$table_name = $wpdb->prefix . 'dang_ky_tu_van';
	$rows       = $wpdb->get_results( "SELECT * FROM $table_name ORDER BY id DESC" );
	$export_url = wp_nonce_url( admin_url( 'edit.php?post_type=dang_ky_tu_van&page=ttnv-db-registrations&export_csv=1' ), 'ttnv_export_csv' );
	?>
	<div class="wrap">
		<h1 class="wp-heading-inline">Bảng dữ liệu MySQL: <code><?php echo esc_html( $table_name ); ?></code></h1>
		<a href="<?php echo esc_url( $export_url ); ?>" class="page-title-action">Xuất file Excel (CSV)</a>
		<hr class="wp-header-end" />

		<p>Dữ liệu khách hàng gửi từ Form tư vấn trên Trang chủ và Trang chi tiết khóa học được lưu trực tiếp vào bảng <code><?php echo esc_html( $table_name ); ?></code> trong cơ sở dữ liệu MySQL (<code>wordpress_hocvan</code>).</p>

		<table class="wp-list-table widefat fixed striped" style="margin-top:15px;">
			<thead>
				<tr>
					<th style="width:60px;">ID</th>
					<th>Họ tên Phụ huynh / HS</th>
					<th style="width:130px;">Số điện thoại</th>
					<th>Khối lớp đăng ký</th>
					<th>Nội dung cần tư vấn</th>
					<th style="width:170px;">Trạng thái xử lý</th>
					<th style="width:150px;">Thời gian lưu DB</th>
				</tr>
			</thead>
			<tbody>
				<?php if ( empty( $rows ) ) : ?>
					<tr>
						<td colspan="7">Chưa có dữ liệu đăng ký nào trong bảng <code><?php echo esc_html( $table_name ); ?></code>.</td>
					</tr>
				<?php else : ?>
					<?php foreach ( $rows as $row ) : ?>
						<tr>
							<td><strong>#<?php echo esc_html( $row->id ); ?></strong></td>
							<td><strong><?php echo esc_html( $row->ho_ten ); ?></strong></td>
							<td><a href="tel:<?php echo esc_attr( $row->so_dien_thoai ); ?>"><strong><?php echo esc_html( $row->so_dien_thoai ); ?></strong></a></td>
							<td><?php echo esc_html( $row->khoi_lop_ten ); ?></td>
							<td><?php echo esc_html( $row->noi_dung ?: '—' ); ?></td>
							<td>
								<form method="post" style="display:flex;gap:4px;align-items:center;">
									<?php wp_nonce_field( 'ttnv_db_action' ); ?>
									<input type="hidden" name="ttnv_update_db_status" value="1" />
									<input type="hidden" name="db_row_id" value="<?php echo esc_attr( $row->id ); ?>" />
									<select name="new_status" onchange="this.form.submit()" style="font-size:12px;">
										<option value="new" <?php selected( $row->trang_thai, 'new' ); ?>>Mới nhận</option>
										<option value="contacted" <?php selected( $row->trang_thai, 'contacted' ); ?>>Đã liên hệ</option>
										<option value="enrolled" <?php selected( $row->trang_thai, 'enrolled' ); ?>>Đã xếp lớp</option>
									</select>
								</form>
							</td>
							<td><?php echo esc_html( $row->created_at ); ?></td>
						</tr>
					<?php endforeach; ?>
				<?php endif; ?>
			</tbody>
		</table>
	</div>
	<?php
}

/**
 * 6. WordPress Customizer Settings (Hero, Contact, Footer)
 */
function ttnv_customize_register( $wp_customize ) {
	// Section: Hero Banner
	$wp_customize->add_section(
		'ttnv_hero_section',
		array(
			'title'    => '1. Trang chủ - Phần Mở Đầu (Hero)',
			'priority' => 30,
		)
	);

	$hero_fields = array(
		'ttnv_hero_badge'      => array( 'Nhãn phía trên tiêu đề', 'Trung Tâm Bồi Dưỡng Ngữ Văn THCS' ),
		'ttnv_hero_title'      => array( 'Tiêu đề chính (H1)', 'Khơi Nguồn Đam Mê – Chinh Phục Ngữ Văn 6–9' ),
		'ttnv_hero_desc'       => array( 'Mô tả ngắn', 'Đồng hành cùng học sinh trung học cơ sở xây dựng nền tảng đọc hiểu sâu sắc, tư duy phản biện sắc bén và khả năng diễn đạt giàu cảm xúc, tự tin bứt phá trong mọi kỳ thi.' ),
		'ttnv_hero_quote'      => array( 'Trích dẫn văn học', '“Văn học là nhân học. Dạy văn không chỉ là dạy cách viết một bài văn hay, mà là đánh thức tâm hồn và tư duy độc lập của mỗi đứa trẻ.”' ),
		'ttnv_hero_image'      => array( 'URL Ảnh Hero', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjgvFaqiNkWN6KTTJPEE15TNvXp_36IZmzevdz4JCUJdLAQKboXuBjHnmo_WAxT14mE6q11c29rmi4genmXQawS51EPOnYgtkP-A8wINFgRzbVKKe4Z2oX0lOcl8xMVCUysdELS_kDvDdgFpJMJMVTn1klTtaEepYI4Vc13bZbSIEGSvH58zfpENe3HExPRmWM-xADnh17iimW1voterdShuAwLDnffhN3BjrC6yLQ' ),
		'ttnv_hero_stat_num'   => array( 'Chỉ số thống kê nổi bật', '98%' ),
		'ttnv_hero_stat_text'  => array( 'Mô tả chỉ số thống kê', 'Học viên đạt điểm Khá, Giỏi & đỗ chuyên Văn' ),
		'ttnv_hero_exp_badge'  => array( 'Nhãn số năm kinh nghiệm', '10+ Năm Kinh Nghiệm' ),
	);

	foreach ( $hero_fields as $id => $info ) {
		$wp_customize->add_setting(
			$id,
			array(
				'default'           => $info[1],
				'sanitize_callback' => 'sanitize_text_field',
			)
		);
		$wp_customize->add_control(
			$id,
			array(
				'label'   => $info[0],
				'section' => 'ttnv_hero_section',
				'type'    => 'text',
			)
		);
	}

	// Section: Thông tin Liên hệ & Footer
	$wp_customize->add_section(
		'ttnv_contact_section',
		array(
			'title'    => '2. Thông tin Liên hệ & Chân trang',
			'priority' => 31,
		)
	);

	$contact_fields = array(
		'ttnv_brand_name'    => array( 'Tên thương hiệu (Header & Footer)', 'Trung Tâm Ngữ Văn' ),
		'ttnv_logo_url'      => array( 'URL Logo mặc định', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmanfCp33Ly_Gu6acfwbu25NEuqRyFgMHmfrdbECGg_jv2zHEFJrfu5Pqm1nMl0DdJ_7WDOUp02JH4Hn-0dANI4TbIzcF385BUFbV3P0YwUi-oN7cgMUEOVxIhixEsffSbLTBVqPzgcigjXpDSVgd2Iiw0ACljKL43CDAsdtTAn1WkRuuyGhK_1gVm8-70oaYVPdj4EbpSRKnKorGMUdhuptLsE3wAJF_-IP4uis6B' ),
		'ttnv_address'       => array( 'Địa chỉ trung tâm', 'Số 18 Phố Văn Miếu, Quận Đống Đa, Hà Nội' ),
		'ttnv_phone'         => array( 'Hotline / Zalo', '024 3845 6789 • 0912 345 678' ),
		'ttnv_phone_short'   => array( 'Số điện thoại hiển thị ở Footer', '024 3845 6789' ),
		'ttnv_email'         => array( 'Email liên hệ', 'tuvan@trungtamnguvan.edu.vn' ),
		'ttnv_hours'         => array( 'Giờ làm việc', 'Thứ 2 – Chủ nhật: 08:00 – 20:30' ),
		'ttnv_map_image'     => array( 'URL Ảnh bản đồ minh họa', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJ8zcB6ZFFFrhXtUh0EY5XfVUIg1g8CPqjxe2W5qvNUWogOn0u8lHGXBNm8BcUjt-oITi05Zq1uB_PW9_GsP1QyNyM4V3v0QSFckZBIo_oy_z81e0IhDhA9uTGzelfq8F_3uU_dYnbFgrtL2qMphbS84teorrZ3b4I0DwLAzzb5kIWBv_W31Cd1-iCvA6Fkd1dRk0Qeq36_Zobakv2kNCYshLemsEXLnKR0iEkHIkC' ),
		'ttnv_footer_desc'   => array( 'Giới thiệu ngắn ở Footer', 'Bồi dưỡng tư duy đọc hiểu, cảm thụ văn học và kỹ năng viết nghị luận chuyên sâu dành cho học sinh THCS từ lớp 6 đến lớp 9.' ),
		'ttnv_copyright'     => array( 'Bản quyền chân trang', '© 2025 Trung Tâm Bồi Dưỡng Ngữ Văn. Bảo lưu mọi quyền.' ),
	);

	foreach ( $contact_fields as $id => $info ) {
		$wp_customize->add_setting(
			$id,
			array(
				'default'           => $info[1],
				'sanitize_callback' => 'sanitize_text_field',
			)
		);
		$wp_customize->add_control(
			$id,
			array(
				'label'   => $info[0],
				'section' => 'ttnv_contact_section',
				'type'    => 'text',
			)
		);
	}
}
add_action( 'customize_register', 'ttnv_customize_register' );

/**
 * 7. Default Prototype Data & Automatic Seeder
 */
function ttnv_get_default_courses() {
	return array(
		array(
			'title'         => 'Xây dựng nền tảng & Cảm thụ',
			'grade_badge'   => 'Lớp 6',
			'is_featured'   => '0',
			'icon_name'     => 'menu_book',
			'description'   => 'Dành cho học sinh chuyển cấp, làm quen phương pháp đọc hiểu văn bản tự sự, trữ tình và rèn diễn đạt mạch lạc.',
			'highlights'    => "Mở rộng vốn từ vựng & hình ảnh\nViết đoạn văn miêu tả, kể chuyện sáng tạo\nHình thành thói quen đọc sách chủ động",
			'schedule_info' => '2 buổi/tuần • Sĩ số 10–12 HS',
			'order'         => 1,
		),
		array(
			'title'         => 'Phát triển tư duy nghị luận',
			'grade_badge'   => 'Lớp 7',
			'is_featured'   => '0',
			'icon_name'     => 'psychology',
			'description'   => 'Dành cho học sinh muốn nâng cao khả năng lập luận, phân tích tác phẩm văn học và trình bày quan điểm cá nhân.',
			'highlights'    => "Làm chủ kỹ năng lập dàn ý logic\nViết bài nghị luận xã hội ngắn gọn, sắc sảo\nPhân biệt các biện pháp tu từ chuyên sâu",
			'schedule_info' => '2 buổi/tuần • Sĩ số 10–12 HS',
			'order'         => 2,
		),
		array(
			'title'         => 'Bứt phá kỹ năng viết & Phân tích',
			'grade_badge'   => 'Lớp 8',
			'is_featured'   => '0',
			'icon_name'     => 'edit_note',
			'description'   => 'Dành cho học sinh chuẩn bị bước vào giai đoạn ôn thi cuối cấp, rèn kỹ năng viết bài văn hoàn chỉnh đạt điểm cao.',
			'highlights'    => "Phân tích chuyên sâu truyện ngắn & thơ\nRèn văn phong giàu hình ảnh, có chiều sâu\nTiếp cận đề thi học sinh giỏi cấp Quận",
			'schedule_info' => '2 buổi/tuần • Sĩ số 10–12 HS',
			'order'         => 3,
		),
		array(
			'title'         => 'Luyện thi vào 10 & Chuyên Văn',
			'grade_badge'   => 'Lớp 9 • Trọng điểm',
			'is_featured'   => '1',
			'icon_name'     => 'workspace_premium',
			'description'   => 'Dành cho học sinh cuối cấp mục tiêu đỗ trường THPT Top đầu, trường Chuyên và đạt giải Học sinh giỏi Thành phố.',
			'highlights'    => "Hệ thống hóa toàn bộ kiến thức trọng tâm\nLuyện đề chuẩn cấu trúc Sở GD&ĐT\nChấm chữa bài chi tiết 1-1 hàng tuần",
			'schedule_info' => '2–3 buổi/tuần • Kèm sát 1-1',
			'order'         => 4,
		),
	);
}

function ttnv_get_default_methods() {
	return array(
		array(
			'title'       => 'Sơ đồ tư duy văn học',
			'icon_name'   => 'account_tree',
			'color_theme' => 'primary',
			'description' => 'Hệ thống hóa tác phẩm, nhân vật và luận điểm bằng sơ đồ trực quan giúp học sinh ghi nhớ sâu sắc và triển khai bài viết mạch lạc, không sót ý.',
			'order'       => 1,
		),
		array(
			'title'       => 'Thảo luận phản biện đa chiều',
			'icon_name'   => 'forum',
			'color_theme' => 'secondary',
			'description' => 'Lớp học tương tác khuyến khích học sinh đặt câu hỏi, tranh luận văn minh về các vấn đề xã hội và giá trị nhân văn trong tác phẩm.',
			'order'       => 2,
		),
		array(
			'title'       => 'Đọc hiểu & Viết sáng tạo',
			'icon_name'   => 'auto_stories',
			'color_theme' => 'secondary',
			'description' => 'Rèn kỹ năng đọc sâu văn bản ngoài sách giáo khoa, kết hợp thực hành viết đoạn mở bài ấn tượng và liên hệ mở rộng tinh tế.',
			'order'       => 3,
		),
		array(
			'title'       => 'Cá nhân hóa lộ trình',
			'icon_name'   => 'person_search',
			'color_theme' => 'primary',
			'description' => 'Đánh giá năng lực đầu vào kỹ lưỡng, theo dõi tiến bộ từng tuần và điều chỉnh bài tập phù hợp với thế mạnh của từng học sinh.',
			'order'       => 4,
		),
	);
}

function ttnv_get_default_achievements() {
	return array(
		array(
			'name'            => 'Nguyễn Minh Anh',
			'award_badge'     => 'Giải Nhất Thành phố',
			'school_class'    => 'Lớp 9A1 • THCS Trưng Vương',
			'quote'           => '“Nhờ cô hướng dẫn cách lập sơ đồ tư duy và đọc mở rộng, em không còn sợ đề nghị luận văn học dài mà luôn biết cách tìm ra góc nhìn riêng.”',
			'sub_achievement' => 'Đỗ Chuyên Văn THPT Chu Văn An',
			'avatar_url'      => 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1peOiLsCQGCjRKLCXpYqEJN51vh6LgLq64GhBiCIR-AT3Gc_ZTaHc-K-poJK0ptw1VvDdT29M5IWCFXoI3yThRbIXRYMmXppT1TlnbjOg7zpzfwZxdSral49wX5yRMN186ngQvWFcvO7swKMd-HryU6N_ZAB-_zh-ZbYra4HjFJDore9C_5MyQfjroYdBpQxZg_E5xQUKpWWbmyrCEQv8fvrBMYZZLZulNihrstBj',
			'order'           => 1,
		),
		array(
			'name'            => 'Trần Hoàng Nam',
			'award_badge'     => 'Giải Nhì Thành phố',
			'school_class'    => 'Lớp 9C • THCS Cầu Giấy',
			'quote'           => '“Trước đây em viết văn rất khô khan. Sau 1 năm học tại trung tâm, em đã biết cách diễn đạt tinh tế và đạt 9.25 điểm Văn thi vào 10.”',
			'sub_achievement' => 'Á khoa Ngữ văn Kỳ thi HSG Quận',
			'avatar_url'      => 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqe6k0tT2tgYQevymxzDeTs_lG8s1G5gkBD0AbnFSOFs7eA_TsppDalIYBlb-3ODgemHxxDr68jo_hwxfzWCMzAijH0t0sYfBGW43C98IpmSrfQHIxwOFilFInUGW2jvo1aL2rdSoo8ahj1ZGIj42R3s9YqkPwWjVKlbL3dSXOfIC9IgaZy8S5zXDKuZ1Cdb-_a_zKYFkZh8EJp8qOlE2kpF9KrdnWCNFVpNBmQfjI',
			'order'           => 2,
		),
		array(
			'name'            => 'Lê Thảo Vy',
			'award_badge'     => 'Giải Ba Thành phố',
			'school_class'    => 'Lớp 8B • THCS Giảng Võ',
			'quote'           => '“Mỗi buổi thảo luận trên lớp đều rất sôi nổi. Thầy cô luôn lắng nghe và trân trọng từng ý tưởng nhỏ nhất của chúng em.”',
			'sub_achievement' => 'Thành viên Đội tuyển HSG Lớp 9',
			'avatar_url'      => 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlHBZbXS9OsKi16gEWJdvGpIjd92uR3ZAuykksVRAUK699lfDUevrjVRnHmM_8m0BYlkGZMqB8gdxXk4_M_ZomjJJJ6IljupoywgpI4JYQJKENidLMRdsDtXIFBckOAWIh9Y4srd2lj-y0LjlY6-hE-FpIrOQngC9YRmoBjtPUHOW7EUzlow0CDSUHVNq40OFSHOZCXO9poIzishu5IjCLnz0ZF0eBtbFPU8Gl5unF',
			'order'           => 3,
		),
	);
}

function ttnv_get_default_teachers() {
	return array(
		array(
			'name'         => 'Cô Nguyễn Thu Hà',
			'degree_badge' => 'Thạc sĩ Ngữ văn • 14 năm KN',
			'role_title'   => 'Giáo viên giỏi cấp Thành phố',
			'quote'        => '“Mỗi học sinh đều có một giọng văn riêng. Nhiệm vụ của người thầy là giúp các em tìm thấy và tự tin cất lên tiếng nói ấy.”',
			'avatar_url'   => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCncolcBxovffpxFwGoG_Ttq6pXGE7I9lcmVFsyJgNO381O8CAwd498DefW5WhyuZI6VmeZeWKlnVugvIXL-6cJJqlxKb-K00MhB2tCO7aUs_HGXVoaUVcsJH3lOIIdaTJmYJZQ0wIMN3e4P3j46nt2QkbLLSlF4dU8vtjQ9bSgn6qRppY4uFVy8drYFdvh0c4I4FKfi1kJW7wCZkdwWVGSClOZlih4esTNYygommRQ',
			'order'        => 1,
		),
		array(
			'name'         => 'Thầy Phạm Quang Minh',
			'degree_badge' => 'Thạc sĩ Lý luận Văn học • 12 năm KN',
			'role_title'   => 'Chuyên gia luyện thi Chuyên & HSG',
			'quote'        => '“Văn chương không nằm ngoài cuộc sống. Khi hiểu được chiều sâu nhân bản, học sinh sẽ viết bằng cả trái tim và trí tuệ.”',
			'avatar_url'   => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpspN9mzK-vWs1Lh5hlySq-UDIn3_Eb2yRhWku2daXlBQViWWceeqcVmD5SkTxuZw3_0mSYx5jBioebzvbrp7HvIGvpULjeQiIXplG-0gSI2UYj4Ukr7MdfFEhqpqggiEXWPCaCNDupcGTgjs8TNJZXh829pcln4fo1QSMO78_JkzOXokEQwmSFYSzo2SkTOPilF_khxkuAqFBLYHYqFxJ_cr6offi4ho167OnVNRe',
			'order'        => 2,
		),
		array(
			'name'         => 'Cô Trần Mai Linh',
			'degree_badge' => 'Cử nhân Sư phạm Xuất sắc • 10 năm KN',
			'role_title'   => 'Tổ trưởng chuyên môn Khối 6–7',
			'quote'        => '“Yêu thương và kiên nhẫn là chìa khóa giúp học sinh THCS vượt qua nỗi sợ viết văn, biến mỗi giờ học thành một hành trình khám phá.”',
			'avatar_url'   => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYMQleo8vwqFeIkXHO26CuaIONWfu8zuE12UoJSDGekLDQcxs1smp5FuWW_Elbr5n9Csf9Xjw2oTjSgHSrwKXIVf3zbz78O-CmJRZDV8pXkNcziK27XbNLg01Vzp8FMtgvDh3fLrdktgl4eeFswHssQY0h_nNA6T1MoCdRbGxAhH6pvcvBzKhe0oDfRsJUTbLaVdm4yfpi3aZhHUX5Glz_cO95t9dkre1mWcbDF0k8',
			'order'        => 3,
		),
	);
}

/**
 * Automatically seed sample data into Custom Post Types once
 */
function ttnv_maybe_seed_prototype_data() {
	if ( get_option( 'ttnv_prototype_seeded_v1' ) ) {
		return;
	}

	// Check if posts already exist
	$existing_courses = get_posts( array( 'post_type' => 'khoa_hoc', 'posts_per_page' => 1 ) );
	if ( empty( $existing_courses ) ) {
		foreach ( ttnv_get_default_courses() as $item ) {
			$pid = wp_insert_post(
				array(
					'post_type'    => 'khoa_hoc',
					'post_title'   => $item['title'],
					'post_content' => $item['description'],
					'post_status'  => 'publish',
					'menu_order'   => $item['order'],
				)
			);
			if ( ! is_wp_error( $pid ) ) {
				update_post_meta( $pid, '_ttnv_grade_badge', $item['grade_badge'] );
				update_post_meta( $pid, '_ttnv_is_featured', $item['is_featured'] );
				update_post_meta( $pid, '_ttnv_icon_name', $item['icon_name'] );
				update_post_meta( $pid, '_ttnv_highlights', $item['highlights'] );
				update_post_meta( $pid, '_ttnv_schedule_info', $item['schedule_info'] );
			}
		}
	}

	$existing_methods = get_posts( array( 'post_type' => 'phuong_phap', 'posts_per_page' => 1 ) );
	if ( empty( $existing_methods ) ) {
		foreach ( ttnv_get_default_methods() as $item ) {
			$pid = wp_insert_post(
				array(
					'post_type'    => 'phuong_phap',
					'post_title'   => $item['title'],
					'post_content' => $item['description'],
					'post_status'  => 'publish',
					'menu_order'   => $item['order'],
				)
			);
			if ( ! is_wp_error( $pid ) ) {
				update_post_meta( $pid, '_ttnv_icon_name', $item['icon_name'] );
				update_post_meta( $pid, '_ttnv_color_theme', $item['color_theme'] );
			}
		}
	}

	$existing_achievements = get_posts( array( 'post_type' => 'thanh_tich', 'posts_per_page' => 1 ) );
	if ( empty( $existing_achievements ) ) {
		foreach ( ttnv_get_default_achievements() as $item ) {
			$pid = wp_insert_post(
				array(
					'post_type'    => 'thanh_tich',
					'post_title'   => $item['name'],
					'post_content' => $item['quote'],
					'post_status'  => 'publish',
					'menu_order'   => $item['order'],
				)
			);
			if ( ! is_wp_error( $pid ) ) {
				update_post_meta( $pid, '_ttnv_award_badge', $item['award_badge'] );
				update_post_meta( $pid, '_ttnv_school_class', $item['school_class'] );
				update_post_meta( $pid, '_ttnv_sub_achievement', $item['sub_achievement'] );
				update_post_meta( $pid, '_ttnv_avatar_url', $item['avatar_url'] );
			}
		}
	}

	$existing_teachers = get_posts( array( 'post_type' => 'giao_vien', 'posts_per_page' => 1 ) );
	if ( empty( $existing_teachers ) ) {
		foreach ( ttnv_get_default_teachers() as $item ) {
			$pid = wp_insert_post(
				array(
					'post_type'    => 'giao_vien',
					'post_title'   => $item['name'],
					'post_content' => $item['quote'],
					'post_status'  => 'publish',
					'menu_order'   => $item['order'],
				)
			);
			if ( ! is_wp_error( $pid ) ) {
				update_post_meta( $pid, '_ttnv_degree_badge', $item['degree_badge'] );
				update_post_meta( $pid, '_ttnv_role_title', $item['role_title'] );
				update_post_meta( $pid, '_ttnv_avatar_url', $item['avatar_url'] );
			}
		}
	}

	update_option( 'ttnv_prototype_seeded_v1', 1 );
}
add_action( 'init', 'ttnv_maybe_seed_prototype_data', 20 );

/**
 * Flush rewrite rules once so single-khoa_hoc.php URLs resolve cleanly
 */
function ttnv_maybe_flush_rewrites() {
	if ( ! get_option( 'ttnv_rewrite_flushed_v2' ) ) {
		flush_rewrite_rules( false );
		update_option( 'ttnv_rewrite_flushed_v2', 1 );
	}
}
add_action( 'init', 'ttnv_maybe_flush_rewrites', 30 );

/**
 * Rich Default Curriculum & Details per Grade Level (6, 7, 8, 9) for Course Detail Page
 */
function ttnv_get_course_detail_defaults( $grade_badge = '' ) {
	$key = 'lop-6';
	if ( strpos( $grade_badge, '7' ) !== false ) {
		$key = 'lop-7';
	} elseif ( strpos( $grade_badge, '8' ) !== false ) {
		$key = 'lop-8';
	} elseif ( strpos( $grade_badge, '9' ) !== false ) {
		$key = 'lop-9';
	}

	$details = array(
		'lop-6' => array(
			'grade_code'      => 'lop-6',
			'subtitle'        => 'Chương trình Ngữ Văn Lớp 6 • Chuẩn GDPT Mới',
			'duration_detail' => '36 tuần học (72 buổi) • 90 phút/buổi • Học trực tiếp hoặc Online kết hợp',
			'literary_quote'  => '“Bước vào cấp THCS, mỗi trang văn là một chân trời mới đánh thức trí tưởng tượng, lòng trắc ẩn và khả năng biểu đạt cảm xúc trong trẻo của tuổi học trò.”',
			'hero_image'      => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjgvFaqiNkWN6KTTJPEE15TNvXp_36IZmzevdz4JCUJdLAQKboXuBjHnmo_WAxT14mE6q11c29rmi4genmXQawS51EPOnYgtkP-A8wINFgRzbVKKe4Z2oX0lOcl8xMVCUysdELS_kDvDdgFpJMJMVTn1klTtaEepYI4Vc13bZbSIEGSvH58zfpENe3HExPRmWM-xADnh17iimW1voterdShuAwLDnffhN3BjrC6yLQ',
			'teacher_name'    => 'Cô Trần Mai Linh',
			'teacher_role'    => 'Tổ trưởng chuyên môn Khối 6–7 • 10 năm kinh nghiệm',
			'teacher_badge'   => 'Cử nhân Sư phạm Xuất sắc',
			'teacher_quote'   => '“Ở lớp 6, điều quan trọng nhất là giúp các con vượt qua bỡ ngỡ chuyển cấp, tìm thấy niềm vui đọc sách và tự tin viết nên những câu văn giàu hình ảnh đầu tiên.”',
			'teacher_avatar'  => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYMQleo8vwqFeIkXHO26CuaIONWfu8zuE12UoJSDGekLDQcxs1smp5FuWW_Elbr5n9Csf9Xjw2oTjSgHSrwKXIVf3zbz78O-CmJRZDV8pXkNcziK27XbNLg01Vzp8FMtgvDh3fLrdktgl4eeFswHssQY0h_nNA6T1MoCdRbGxAhH6pvcvBzKhe0oDfRsJUTbLaVdm4yfpi3aZhHUX5Glz_cO95t9dkre1mWcbDF0k8',
			'target_audience' => array(
				'Học sinh mới chuyển cấp từ Tiểu học lên lớp 6 còn bỡ ngỡ với cách học và dung lượng tác phẩm THCS.',
				'Học sinh diễn đạt còn rời rạc, vốn từ hạn chế, thường bí ý khi viết đoạn văn cảm thụ hoặc bài văn tự sự, miêu tả.',
				'Học sinh muốn xây dựng nền tảng đọc hiểu vững chắc cho cả 3 bộ sách (Kết nối tri thức, Cánh diều, Chân trời sáng tạo).',
			),
			'learning_outcomes' => array(
				'Nắm vững đặc trưng thể loại truyện đồng thoại, truyền thuyết, cổ tích, thơ lục bát và hồi ký.',
				'Làm chủ kỹ năng tóm tắt văn bản bằng sơ đồ tư duy và nhận diện nhanh các biện pháp tu từ.',
				'Viết được đoạn văn cảm nhận 150–200 chữ và bài văn kể lại trải nghiệm có chiều sâu cảm xúc.',
				'Hình thành thói quen đọc sách chủ động và sổ tay tích lũy từ vựng văn học mỗi tuần.',
			),
			'modules' => array(
				array(
					'title'    => 'Chuyên đề 01: Phương pháp đọc hiểu văn bản Truyện & Ký',
					'sessions' => '18 buổi',
					'desc'     => 'Khám phá đặc trưng truyền thuyết, cổ tích, truyện đồng thoại. Rèn kỹ năng xác định ngôi kể, cốt truyện, chi tiết tiêu biểu và thông điệp nhân văn của tác phẩm ngoài SGK.',
				),
				array(
					'title'    => 'Chuyên đề 02: Cảm thụ Thơ lục bát & Biện pháp tu từ',
					'sessions' => '16 buổi',
					'desc'     => 'Nhận diện vần, nhịp, hình ảnh thơ và phân tích tác dụng của so sánh, nhân hóa, ẩn dụ, điệp ngữ trong những bài thơ viết về gia đình, quê hương.',
				),
				array(
					'title'    => 'Chuyên đề 03: Kỹ năng viết bài văn Tự sự & Miêu tả sáng tạo',
					'sessions' => '20 buổi',
					'desc'     => 'Hướng dẫn lập dàn ý 3 phần rõ ràng, cách mở bài gián tiếp cuốn hút, kết hợp yếu tố miêu tả nội tâm và biểu cảm khi kể lại một trải nghiệm đáng nhớ.',
				),
				array(
					'title'    => 'Chuyên đề 04: Bước đầu làm quen Nghị luận & Văn bản thông tin',
					'sessions' => '18 buổi',
					'desc'     => 'Rèn tư duy nêu ý kiến cá nhân trước một hiện tượng đời sống gần gũi; thực hành tổng hợp và luyện bộ đề kiểm tra Giữa kỳ, Cuối kỳ đạt điểm 8.5+.',
				),
			),
		),
		'lop-7' => array(
			'grade_code'      => 'lop-7',
			'subtitle'        => 'Chương trình Ngữ Văn Lớp 7 • Tư Duy & Cảm Thụ',
			'duration_detail' => '36 tuần học (72 buổi) • 90 phút/buổi • Học trực tiếp hoặc Online kết hợp',
			'literary_quote'  => '“Từ cảm xúc hồn nhiên đến lập luận sắc bén — Lớp 7 là bước ngoặt giúp học sinh biết lắng nghe đa chiều và cất lên tiếng nói cá nhân có trách nhiệm.”',
			'hero_image'      => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjgvFaqiNkWN6KTTJPEE15TNvXp_36IZmzevdz4JCUJdLAQKboXuBjHnmo_WAxT14mE6q11c29rmi4genmXQawS51EPOnYgtkP-A8wINFgRzbVKKe4Z2oX0lOcl8xMVCUysdELS_kDvDdgFpJMJMVTn1klTtaEepYI4Vc13bZbSIEGSvH58zfpENe3HExPRmWM-xADnh17iimW1voterdShuAwLDnffhN3BjrC6yLQ',
			'teacher_name'    => 'Cô Trần Mai Linh',
			'teacher_role'    => 'Tổ trưởng chuyên môn Khối 6–7 • 10 năm kinh nghiệm',
			'teacher_badge'   => 'Cử nhân Sư phạm Xuất sắc',
			'teacher_quote'   => '“Khi học sinh hiểu được cấu trúc của một lập luận chặt chẽ, các em sẽ không bao giờ còn sợ những đề văn nghị luận xã hội hay phân tích nhân vật.”',
			'teacher_avatar'  => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYMQleo8vwqFeIkXHO26CuaIONWfu8zuE12UoJSDGekLDQcxs1smp5FuWW_Elbr5n9Csf9Xjw2oTjSgHSrwKXIVf3zbz78O-CmJRZDV8pXkNcziK27XbNLg01Vzp8FMtgvDh3fLrdktgl4eeFswHssQY0h_nNA6T1MoCdRbGxAhH6pvcvBzKhe0oDfRsJUTbLaVdm4yfpi3aZhHUX5Glz_cO95t9dkre1mWcbDF0k8',
			'target_audience' => array(
				'Học sinh lớp 7 bắt đầu chuyển từ văn tự sự sang văn nghị luận xã hội và phân tích đặc điểm nhân vật.',
				'Học sinh chưa biết cách lập luận, thiếu dẫn chứng thực tế hoặc viết đoạn văn nghị luận còn lan man.',
				'Học sinh đặt mục tiêu vào đội tuyển Học sinh giỏi Ngữ văn hoặc giữ vững điểm tổng kết 8.5–9.0+.',
			),
			'learning_outcomes' => array(
				'Đọc hiểu sâu các thể loại thơ bốn chữ, năm chữ, truyện ngụ ngôn, tùy bút, tản văn và truyện khoa học viễn tưởng.',
				'Thành thạo kỹ năng xây dựng hệ thống luận điểm – lý lẽ – bằng chứng trong văn nghị luận.',
				'Viết hoàn chỉnh bài văn phân tích đặc điểm nhân vật văn học và bài nghị luận về một vấn đề trong đời sống.',
				'Phát triển tư duy phản biện thông qua các buổi thảo luận bàn tròn hàng tuần.',
			),
			'modules' => array(
				array(
					'title'    => 'Chuyên đề 01: Thơ bốn chữ, năm chữ & Tùy bút, Tản văn',
					'sessions' => '18 buổi',
					'desc'     => 'Cảm nhận vẻ đẹp ngôn từ, nhịp điệu và cái “tôi” trữ tình tinh tế trong tùy bút, tản văn. Thực hành viết đoạn văn ghi lại cảm xúc sau khi đọc một bài thơ.',
				),
				array(
					'title'    => 'Chuyên đề 02: Phân tích đặc điểm Nhân vật văn học',
					'sessions' => '20 buổi',
					'desc'     => 'Phương pháp giải mã nhân vật qua ngoại hình, hành động, ngôn ngữ đối thoại và độc thoại nội tâm. Kỹ thuật chọn lọc chi tiết đắt giá đưa vào bài viết.',
				),
				array(
					'title'    => 'Chuyên đề 03: Tư duy Nghị luận Xã hội sắc bén',
					'sessions' => '18 buổi',
					'desc'     => 'Công thức triển khai bài nghị luận tán thành hoặc phản đối một hiện tượng đời sống. Xây dựng kho dẫn chứng hiện đại, giàu sức thuyết phục.',
				),
				array(
					'title'    => 'Chuyên đề 04: Tổng ôn Tiếng Việt chuyên sâu & Luyện đề',
					'sessions' => '16 buổi',
					'desc'     => 'Hệ thống hóa phó từ, số từ, mạch lạc và liên kết trong văn bản; rèn chiến thuật phân bổ thời gian làm bài thi học kỳ chuẩn cấu trúc mới.',
				),
			),
		),
		'lop-8' => array(
			'grade_code'      => 'lop-8',
			'subtitle'        => 'Chương trình Ngữ Văn Lớp 8 • Bứt Phá Kỹ Năng Viết',
			'duration_detail' => '38 tuần học (76 buổi) • 120 phút/buổi • Học trực tiếp hoặc Online kết hợp',
			'literary_quote'  => '“Lớp 8 là bản lề quan trọng nhất để chuyển mình từ người đọc cảm tính thành người viết có tư duy phân tích, lý luận và chiều sâu thẩm mỹ.”',
			'hero_image'      => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjgvFaqiNkWN6KTTJPEE15TNvXp_36IZmzevdz4JCUJdLAQKboXuBjHnmo_WAxT14mE6q11c29rmi4genmXQawS51EPOnYgtkP-A8wINFgRzbVKKe4Z2oX0lOcl8xMVCUysdELS_kDvDdgFpJMJMVTn1klTtaEepYI4Vc13bZbSIEGSvH58zfpENe3HExPRmWM-xADnh17iimW1voterdShuAwLDnffhN3BjrC6yLQ',
			'teacher_name'    => 'Cô Nguyễn Thu Hà',
			'teacher_role'    => 'Giáo viên giỏi cấp Thành phố • Thạc sĩ Ngữ văn (14 năm KN)',
			'teacher_badge'   => 'Thạc sĩ Ngữ văn • 14 năm KN',
			'teacher_quote'   => '“Mỗi học sinh đều có một giọng văn riêng. Ở năm học bản lề lớp 8, cô sẽ đồng hành giúp các em mài sắc khả năng phân tích tác phẩm để sẵn sàng bứt phá ở lớp 9.”',
			'teacher_avatar'  => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCncolcBxovffpxFwGoG_Ttq6pXGE7I9lcmVFsyJgNO381O8CAwd498DefW5WhyuZI6VmeZeWKlnVugvIXL-6cJJqlxKb-K00MhB2tCO7aUs_HGXVoaUVcsJH3lOIIdaTJmYJZQ0wIMN3e4P3j46nt2QkbLLSlF4dU8vtjQ9bSgn6qRppY4uFVy8drYFdvh0c4I4FKfi1kJW7wCZkdwWVGSClOZlih4esTNYygommRQ',
			'target_audience' => array(
				'Học sinh lớp 8 cần hoàn thiện kỹ năng phân tích tác phẩm truyện ngắn, thơ Đường luật, thơ tự do và văn bản nghị luận.',
				'Học sinh muốn nâng cấp văn phong giàu hình ảnh, biết liên hệ mở rộng và sử dụng kiến thức lý luận văn học cơ bản.',
				'Học sinh chuẩn bị sớm nền tảng cho kỳ thi vào lớp 10 THPT Công lập Top đầu và đội tuyển HSG cấp Quận/Thành phố.',
			),
			'learning_outcomes' => array(
				'Nắm chắc phương pháp đọc hiểu truyện lịch sử, truyện ngắn hiện thực, thơ Đường luật, hài kịch và truyện cười.',
				'Làm chủ cấu trúc bài văn phân tích một tác phẩm văn học (chủ đề, nét đặc sắc về hình thức nghệ thuật).',
				'Biết vận dụng nhận định lý luận văn học để tạo điểm nhấn sáng tạo cho phần Mở bài và Kết bài.',
				'Tự tin xử lý trọn vẹn đề thi cấu trúc Đọc hiểu văn bản ngoài SGK (4 điểm) + Viết (6 điểm).',
			),
			'modules' => array(
				array(
					'title'    => 'Chuyên đề 01: Giải mã Truyện ngắn hiện đại & Truyện lịch sử',
					'sessions' => '20 buổi',
					'desc'     => 'Phân tích tình huống truyện, nghệ thuật xây dựng nhân vật, điểm nhìn trần thuật và giá trị hiện thực – nhân đạo trong các tác phẩm truyện ngắn.',
				),
				array(
					'title'    => 'Chuyên đề 02: Thơ Đường luật & Thơ tự do hiện đại',
					'sessions' => '18 buổi',
					'desc'     => 'Kỹ năng phân tích bố cục, thi tứ, nhãn tự và bức tranh tâm cảnh trong thơ Đường luật cũng như mạch cảm xúc phóng khoáng của thơ tự do.',
				),
				array(
					'title'    => 'Chuyên đề 03: Nghị luận xã hội chuyên sâu & Tư duy phản biện',
					'sessions' => '20 buổi',
					'desc'     => 'Kỹ thuật lật ngược vấn đề, mở rộng góc nhìn đa chiều về các chủ đề trách nhiệm thế hệ trẻ, bản sắc văn hóa và khát vọng cống hiến.',
				),
				array(
					'title'    => 'Chuyên đề 04: Lý luận văn học nhập môn & Luyện đề tiền Lớp 9',
					'sessions' => '18 buổi',
					'desc'     => 'Trang bị các chuyên đề lý luận cơ bản (Chức năng văn học, Phong cách nhà văn) và thực chiến bộ đề khảo sát năng lực chuẩn bị lên lớp 9.',
				),
			),
		),
		'lop-9' => array(
			'grade_code'      => 'lop-9',
			'subtitle'        => 'Chương trình Trọng Điểm • Luyện Thi Vào 10 & Chuyên Văn',
			'duration_detail' => '40 tuần học (80–100 buổi) • 120 phút/buổi • Kèm sát 1-1 hàng tuần',
			'literary_quote'  => '“Chinh phục kỳ thi vào lớp 10 không bằng những trang văn mẫu rập khuôn, mà bằng bản lĩnh tư duy độc lập, kỹ năng làm bài chuẩn xác và trái tim giàu cảm xúc.”',
			'hero_image'      => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjgvFaqiNkWN6KTTJPEE15TNvXp_36IZmzevdz4JCUJdLAQKboXuBjHnmo_WAxT14mE6q11c29rmi4genmXQawS51EPOnYgtkP-A8wINFgRzbVKKe4Z2oX0lOcl8xMVCUysdELS_kDvDdgFpJMJMVTn1klTtaEepYI4Vc13bZbSIEGSvH58zfpENe3HExPRmWM-xADnh17iimW1voterdShuAwLDnffhN3BjrC6yLQ',
			'teacher_name'    => 'Thầy Phạm Quang Minh',
			'teacher_role'    => 'Chuyên gia luyện thi Chuyên & HSG • Thạc sĩ Lý luận Văn học (12 năm KN)',
			'teacher_badge'   => 'Thạc sĩ Lý luận Văn học • 12 năm KN',
			'teacher_quote'   => '“Mỗi bài thi được chấm chữa chi tiết từng câu chữ 1-1 sẽ giúp học sinh nhận ra điểm mạnh cần phát huy và khắc phục triệt để những lỗi mất điểm đáng tiếc.”',
			'teacher_avatar'  => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpspN9mzK-vWs1Lh5hlySq-UDIn3_Eb2yRhWku2daXlBQViWWceeqcVmD5SkTxuZw3_0mSYx5jBioebzvbrp7HvIGvpULjeQiIXplG-0gSI2UYj4Ukr7MdfFEhqpqggiEXWPCaCNDupcGTgjs8TNJZXh829pcln4fo1QSMO78_JkzOXokEQwmSFYSzo2SkTOPilF_khxkuAqFBLYHYqFxJ_cr6offi4ho167OnVNRe',
			'target_audience' => array(
				'Học sinh lớp 9 đặt mục tiêu đạt 8.5 – 9.25+ điểm môn Ngữ văn trong kỳ thi tuyển sinh vào lớp 10 THPT Công lập Top đầu.',
				'Học sinh ôn thi vào các trường THPT Chuyên (Chuyên Chu Văn An, Hà Nội - Amsterdam, Chuyên Nguyễn Huệ, Chuyên Sư Phạm, Chuyên KHXH&NV).',
				'Học sinh cần lộ trình tổng ôn bài bản, luyện đề thực chiến theo cấu trúc mới (100% ngữ liệu ngoài SGK) và được chấm chữa chi tiết 1-1.',
			),
			'learning_outcomes' => array(
				'Làm chủ 100% kỹ thuật xử lý ngữ liệu mới ngoài SGK ở mọi thể loại: Thơ hiện đại, Truyện ngắn, Ký, Kịch và Văn bản nghị luận.',
				'Viết đoạn văn và bài văn Nghị luận văn học – Nghị luận xã hội đạt chuẩn barem điểm tối đa của Sở GD&ĐT.',
				'Vận dụng nhuần nhuyễn kiến thức Lý luận văn học và liên hệ so sánh tác phẩm (dành cho nhóm mục tiêu 9+ và Chuyên Văn).',
				'Trải qua 25+ kỳ thi thử mô phỏng áp lực phòng thi thật, được giáo viên chấm chữa chi tiết từng bài hàng tuần.',
			),
			'modules' => array(
				array(
					'title'    => 'Giai đoạn 01: Hệ thống hóa Toàn diện Kiến thức Thể loại & Tiếng Việt',
					'sessions' => '24 buổi',
					'desc'     => 'Xây dựng phễu phương pháp đọc hiểu nhanh cho 5 nhóm thể loại trọng tâm. Nắm chắc công thức trả lời câu hỏi Nhận biết – Thông hiểu – Vận dụng không mất điểm lẻ.',
				),
				array(
					'title'    => 'Giai đoạn 02: Chuyên đề Viết Nghị luận Xã hội & Nghị luận Văn học 9+',
					'sessions' => '26 buổi',
					'desc'     => 'Rèn kỹ thuật viết đoạn văn 200 chữ và bài văn 600 chữ sắc sảo. Tích hợp lý luận văn học, cách chuyển ý mượt mà và tạo chiều sâu triết lý cho bài viết.',
				),
				array(
					'title'    => 'Giai đoạn 03: Luyện đề Thực chiến Chuẩn Cấu trúc Sở GD&ĐT',
					'sessions' => '20 buổi',
					'desc'     => 'Giải chi tiết bộ 30 đề thi tinh tuyển từ các Quận và trường THCS chất lượng cao. Chấm chữa 1-1 từng bài viết để tối ưu tốc độ và kỹ năng trình bày.',
				),
				array(
					'title'    => 'Giai đoạn 04: Bứt phá Phòng thi & Bồi dưỡng Chuyên sâu (Chuyên Văn)',
					'sessions' => '16 buổi',
					'desc'     => 'Chuyên đề nâng cao về Lý luận văn học, tiếp nhận văn học và luyện đề thi Chuyên những năm gần nhất; củng cố tâm lý và chiến thuật phân bổ 120 phút.',
				),
			),
		),
	);

	return isset( $details[ $key ] ) ? $details[ $key ] : $details['lop-6'];
}
