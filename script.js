/* ============================================
   SUBHO SHETH — Interactive Website Scripts
   ============================================ */

// === Product Catalogue Data ===
const productCatalog = [
    {
        name: '250ml PET Bottle',
        sizeKey: '250ml',
        summary: 'Compact, lightweight PET bottle ideal for events, weddings, cafes, and meetings.',
        specs: [
            'Available as Empty PET Bottle or Filled Drinking Water',
            'Custom waterproof BOPP label with your business name & logo',
            'Shapes: Slim Ribbed & Classic Cylindrical',
            'Cap options: Blue, White, or Black tamper-evident cap',
            'Packaging: Bulk shrink-wrapped trays or cartons'
        ]
    },
    {
        name: '500ml PET Bottle',
        sizeKey: '500ml',
        summary: 'Our most popular size for restaurants, hotels, offices, dhabas, and retail counters.',
        specs: [
            'Available as Empty PET Bottle or Filled Drinking Water',
            'Custom label branding for hospitality & retail brands',
            'Shapes: Ergonomic Grip & Crystal Wave',
            'Cap options: Blue, White, or Custom colour-matched',
            'Packaging: 24-bottle shrink packs or master cartons'
        ]
    },
    {
        name: '1 Litre PET Bottle',
        sizeKey: '1 Litre',
        summary: 'Standard table and retail bottle for hotels, family restaurants, resorts, and distributors.',
        specs: [
            'Available as Empty PET Bottle or Filled Drinking Water',
            'High-visibility label wrap area for restaurant & hotel logos',
            'Shapes: Classic Round & Square Executive',
            'Tamper-evident screw cap sealing',
            'Packaging: 12-bottle shrink bundles or 5-ply cartons'
        ]
    },
    {
        name: '2 Litre PET Bottle',
        sizeKey: '2 Litre',
        summary: 'High-capacity, crush-resistant PET bottle built for group dining, resorts, and wholesale.',
        specs: [
            'Available as Empty PET Bottle or Filled Drinking Water',
            'Custom branding or standard Subho Sheth supply',
            'Shapes: Square Ribbed & Diamond Grip',
            'Heavy-duty screw cap & reinforced ribs',
            'Packaging: 9-bottle shrink bundles or bulk polybags'
        ]
    }
];

// === Mobile Navigation ===
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('active');
        hamburger.classList.toggle('active', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
        mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            mobileMenu.setAttribute('aria-hidden', 'true');
        });
    });
}

// === Active Nav Link on Scroll ===
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
    let currentId = 'home';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 130) {
            currentId = sec.id;
        }
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
}

window.addEventListener('scroll', updateActiveNav);

// === Product Filter ===
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        productCards.forEach(card => {
            const categories = (card.dataset.category || '').split(' ');
            const show = filter === 'all' || categories.includes(filter);
            card.classList.toggle('hidden', !show);
        });
    });
});

// === Product Detail Modal ===
function openProductModal(index) {
    const item = productCatalog[index];
    if (!item) return;

    const modal = document.getElementById('productModal');
    const body = document.getElementById('modalBody');

    body.innerHTML = `
        <span class="section-label">Subho Sheth Product</span>
        <h2 style="font-family:var(--font-display);color:var(--gray-900);margin-bottom:8px;">${item.name}</h2>
        <p style="font-size:0.92rem;color:var(--gray-600);margin-bottom:14px;">${item.summary}</p>
        <ul class="modal-list">
            ${item.specs.map(s => `<li><i class="fas fa-check-circle"></i><span>${s}</span></li>`).join('')}
        </ul>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <button type="button" class="btn btn-primary" style="flex:1;" onclick="closeProductModal(); prefillEnquiry('${item.sizeKey}', 'Custom Branded Water')">
                Customize / Request Quote
            </button>
            <a href="https://wa.me/919876543210?text=${encodeURIComponent('Hello Subho Sheth, I want to enquire about ' + item.name)}" class="btn btn-whatsapp-lg" target="_blank" rel="noopener">
                <i class="fab fa-whatsapp"></i> WhatsApp
            </a>
        </div>
    `;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

document.getElementById('productModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeProductModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProductModal();
});

// === Interactive Live Bottle Label Preview ===
const previewBrandInput = document.getElementById('previewBrandName');
const previewTaglineInput = document.getElementById('previewTagline');
const previewSizeSelect = document.getElementById('previewSize');
const previewThemeSelect = document.getElementById('previewTheme');
const previewLogoUpload = document.getElementById('previewLogoUpload');

const liveLabelName = document.getElementById('liveLabelName');
const liveLabelTagline = document.getElementById('liveLabelTagline');
const liveLabelSize = document.getElementById('liveLabelSize');
const liveBottleLabel = document.getElementById('liveBottleLabel');
const liveLogoImg = document.getElementById('liveLogoImg');
const liveLogoPlaceholder = document.getElementById('liveLogoPlaceholder');

function updateLiveBottlePreview() {
    if (!liveBottleLabel) return;
    liveLabelName.textContent = previewBrandInput.value.trim() || 'Your Business Name';
    liveLabelTagline.textContent = previewTaglineInput.value.trim() || 'Packaged Drinking Water';
    liveLabelSize.textContent = previewSizeSelect.value;

    liveBottleLabel.className = `bottle-label theme-${previewThemeSelect.value}`;
}

if (previewBrandInput) {
    previewBrandInput.addEventListener('input', updateLiveBottlePreview);
    previewTaglineInput.addEventListener('input', updateLiveBottlePreview);
    previewSizeSelect.addEventListener('change', updateLiveBottlePreview);
    previewThemeSelect.addEventListener('change', updateLiveBottlePreview);
}

if (previewLogoUpload) {
    previewLogoUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            liveLogoImg.src = ev.target.result;
            liveLogoImg.style.display = 'block';
            liveLogoPlaceholder.style.display = 'none';
        };
        reader.readAsDataURL(file);
    });
}

function applyPreset(name, tagline, theme) {
    previewBrandInput.value = name;
    previewTaglineInput.value = tagline;
    previewThemeSelect.value = theme;
    updateLiveBottlePreview();
}

function sendPreviewToEnquiry() {
    const brandName = previewBrandInput.value.trim();
    const tagline = previewTaglineInput.value.trim();
    const size = previewSizeSelect.value;
    const theme = previewThemeSelect.options[previewThemeSelect.selectedIndex].text;

    const businessField = document.getElementById('businessName');
    const reqField = document.getElementById('labelRequirements');

    if (businessField && brandName) businessField.value = brandName;
    if (reqField) {
        reqField.value = `Custom Label Preview: Brand="${brandName}", Tagline="${tagline}", Theme="${theme}".`;
    }
    prefillEnquiry(size, 'Custom Branded Water');
}

// === Prefill & Scroll to Enquiry Form ===
function prefillEnquiry(size, service) {
    const sizeSelect = document.getElementById('bottleSize');
    const serviceSelect = document.getElementById('serviceType');
    const enquirySection = document.getElementById('enquiry');

    if (sizeSelect && size) sizeSelect.value = size;
    if (serviceSelect && service) serviceSelect.value = service;
    if (enquirySection) {
        enquirySection.scrollIntoView({ behavior: 'smooth' });
    }
}

// === Logo Upload Filename Hint in Enquiry Form ===
const logoUpload = document.getElementById('logoUpload');
const logoFileName = document.getElementById('logoFileName');
if (logoUpload && logoFileName) {
    logoUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        logoFileName.textContent = file ? `Selected: ${file.name}` : 'PNG, JPG, or PDF';
    });
}

// === Supabase Backend Configuration ===
const SUPABASE_URL = 'https://nbfwopkognchvvstpkoj.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_r2jYLp-1S5CQk5fXQEtWrw_ckmD_jVU';
const supabaseClient = window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
    : null;

// === Enquiry Form Submission (Saves to Supabase) ===
async function handleEnquiry(e) {
    e.preventDefault();

    const business = document.getElementById('businessName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const city = document.getElementById('city').value.trim();
    const service = document.getElementById('serviceType').value;
    const size = document.getElementById('bottleSize').value;
    const qty = document.getElementById('quantity').value;
    const notes = document.getElementById('labelRequirements').value.trim();

    const submitBtn = document.getElementById('submitBtn');
    const formError = document.getElementById('formError');
    const originalBtnHtml = submitBtn.innerHTML;

    if (formError) {
        formError.style.display = 'none';
        formError.textContent = '';
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving Enquiry...';

    try {
        if (!supabaseClient) {
            throw new Error('Supabase client failed to initialize. Please refresh and try again.');
        }

        // Upload optional logo to Supabase Storage (customer-logos bucket)
        let logoPath = null;
        const formLogoFile = logoUpload && logoUpload.files ? logoUpload.files[0] : null;
        const previewLogoFile = previewLogoUpload && previewLogoUpload.files ? previewLogoUpload.files[0] : null;
        const fileToUpload = formLogoFile || previewLogoFile;

        if (fileToUpload) {
            const safeName = fileToUpload.name.replace(/[^a-zA-Z0-9._-]/g, '_');
            const objectPath = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`;
            const { error: uploadError } = await supabaseClient.storage
                .from('customer-logos')
                .upload(objectPath, fileToUpload, {
                    contentType: fileToUpload.type || 'application/octet-stream',
                    upsert: false
                });

            if (uploadError) {
                throw new Error(`Logo upload failed: ${uploadError.message}`);
            }
            logoPath = objectPath;
        }

        // Insert enquiry into public.inquiries
        const { error: insertError } = await supabaseClient
            .from('inquiries')
            .insert({
                business_name: business,
                phone: phone,
                email: email || null,
                city: city,
                service_type: service,
                bottle_size: size,
                quantity: qty,
                label_requirements: notes || null,
                logo_path: logoPath,
                source: 'website_enquiry_form'
            });

        if (insertError) {
            throw new Error(insertError.message || 'Could not save enquiry.');
        }

        const waMessage = `Hello Subho Sheth,\nBusiness/Name: ${business}\nPhone: ${phone}\nCity: ${city}\nService: ${service}\nSize: ${size}\nQuantity: ${qty}${notes ? `\nLabel Notes: ${notes}` : ''}`;
        const waLink = document.getElementById('successWhatsappLink');
        if (waLink) {
            waLink.href = `https://wa.me/919876543210?text=${encodeURIComponent(waMessage)}`;
        }

        const successText = document.getElementById('formSuccessText');
        if (successText) {
            successText.textContent = `Thank you, ${business}! Your enquiry for ${size} (${service}) has been saved. Our team will reach out shortly.`;
        }

        document.getElementById('enquiryForm').style.display = 'none';
        document.getElementById('formSuccess').style.display = 'block';
    } catch (err) {
        if (formError) {
            formError.textContent = err.message || 'Something went wrong while submitting. Please try again or contact us on WhatsApp.';
            formError.style.display = 'block';
        }
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
    }
}

function resetEnquiryForm() {
    const form = document.getElementById('enquiryForm');
    const formError = document.getElementById('formError');
    form.reset();
    if (logoFileName) logoFileName.textContent = 'PNG, JPG, or PDF';
    if (formError) formError.style.display = 'none';
    form.style.display = 'block';
    document.getElementById('formSuccess').style.display = 'none';
}
