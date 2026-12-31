import { expect, Page, test } from "@playwright/test";
import { ProductDescriptionPageSteps } from "../../page-objects/page-steps/product-description-page-steps.ts";
import { ViewCartPageSteps } from "../../page-objects/page-steps/view-cart-page-steps.ts";
import data from "../../testdata/ui/data.json" with { type: "json" };

const cartFlowData = data["Product cart flow"];

async function openMockProductPage(
    page: Page,
    productMarkup: string,
): Promise<void> {
    await page.route("http://cart-flow.test/**", async (route) => {
        const path = new URL(route.request().url()).pathname;
        if (path === "/viewcart") {
            await route.fulfill({
                contentType: "text/html; charset=utf-8",
                body: `<main>
                    <a href="/viewcart" aria-label="Cart">Cart</a>
                    <div id="product"></div>
                    <div><span>Protect Promise Fee</span><span>${cartFlowData.protectionFee}</span></div>
                    <div><span>Total Amount</span><span>${cartFlowData.cartTotal}</span></div>
                    <div id="quantity"><span>Qty: 1</span></div>
                    <div id="quantity-options" hidden>
                        <div>1</div>
                        <div id="quantity-two">2</div>
                        <div>3</div>
                    </div>
                    <button id="remove">Remove</button>
                    <script>
                        if (sessionStorage.getItem("cart-added") === "yes") {
                            document.querySelector("#product").innerHTML =
                                "<span>${cartFlowData.productName}</span><span>${cartFlowData.productPrice}</span>";
                        }
                        const quantity = document.querySelector("#quantity");
                        const quantityOptions = document.querySelector("#quantity-options");
                        quantity.addEventListener("click", () => {
                            quantityOptions.hidden = false;
                        });
                        document.querySelector("#quantity-two").addEventListener("click", () => {
                            quantity.innerHTML = "<span>Qty: 2</span>";
                            quantityOptions.hidden = true;
                            const confirmation = document.createElement("div");
                            confirmation.textContent =
                                "You've changed ${cartFlowData.productName} quantity to 2";
                            document.body.append(confirmation);
                        });
                        document.querySelector("#remove").addEventListener("click", () => {
                            document.querySelector("#product").remove();
                            const confirmation = document.createElement("div");
                            confirmation.textContent = "Item removed from cart";
                            document.body.append(confirmation);
                            const emptyCart = document.createElement("section");
                            emptyCart.innerHTML =
                                "<div>Missing Cart items?</div><a>Continue Shopping</a>";
                            document.body.append(emptyCart);
                        });
                    </script>
                </main>`,
            });
            return;
        }

        await route.fulfill({
            contentType: "text/html; charset=utf-8",
            body: productMarkup,
        });
    });

    await page.goto("http://cart-flow.test/product");
}

test.describe("Product cart CTA variants", () => {
    test("adds through the text button and follows Go to cart", async ({
        page,
    }) => {
        await openMockProductPage(
            page,
            `<main>
                <h1>${cartFlowData.productName}</h1>
                <a href="/viewcart" aria-label="Cart">Cart</a>
                <div id="actions">
                    <div><button id="add">Add to cart</button></div>
                    <div><span>Buy now</span></div>
                </div>
                <script>
                    document.querySelector("#add").addEventListener("click", () => {
                        sessionStorage.setItem("cart-added", "yes");
                        const link = document.createElement("a");
                        link.href = "/viewcart";
                        link.textContent = "Go to cart";
                        document.querySelector("#actions").append(link);
                    });
                </script>
            </main>`,
        );

        const productPage = new ProductDescriptionPageSteps(page);
        await productPage.addToCartAndOpenCart(
            "Go to cart",
            cartFlowData.productName,
        );
        await new ViewCartPageSteps(page).verifyItemAndTotalAmountInCart(
            cartFlowData.productName,
            cartFlowData.productPrice,
        );
        await new ViewCartPageSteps(page).increaseProductQuantity(
            cartFlowData.productName,
        );
    });

    test("adds through the icon button and opens the header cart", async ({
        page,
    }) => {
        await openMockProductPage(
            page,
            `<main>
                <a href="/viewcart" aria-label="Cart">Cart</a>
                <div id="actions">
                    <div>
                        <button aria-label="Add to cart" id="add"><svg></svg></button>
                    </div>
                    <div><span>Buy now</span></div>
                </div>
                <script>
                    document.querySelector("#add").addEventListener("click", () => {
                        sessionStorage.setItem("cart-added", "yes");
                    });
                </script>
            </main>`,
        );

        const productPage = new ProductDescriptionPageSteps(page);
        await productPage.addToCartAndOpenCart(
            "Go to cart",
            cartFlowData.productName,
        );
        await new ViewCartPageSteps(page).verifyItemAndTotalAmountInCart(
            cartFlowData.productName,
            cartFlowData.productPrice,
        );
        await new ViewCartPageSteps(page).removeItemFromCart();
        await new ViewCartPageSteps(page).verifyEmptyCartScreen();
    });

    test("retries after a network error and stops once the item is in cart", async ({
        page,
    }) => {
        await openMockProductPage(
            page,
            `<main>
                <h1>${cartFlowData.productName}</h1>
                <a href="/viewcart" aria-label="Cart">Cart</a>
                <div id="actions">
                    <div><button id="add">Add to cart</button></div>
                    <div><span>Buy now</span></div>
                </div>
                <script>
                    document.querySelector("#add").addEventListener("click", () => {
                        const attempts = Number(sessionStorage.getItem("add-attempts") || "0") + 1;
                        sessionStorage.setItem("add-attempts", String(attempts));
                        if (attempts === 1) {
                            const error = document.createElement("div");
                            error.textContent = "Network error";
                            document.body.append(error);
                            return;
                        }
                        sessionStorage.setItem("cart-added", "yes");
                        const link = document.createElement("a");
                        link.href = "/viewcart";
                        link.textContent = "Go to cart";
                        document.querySelector("#actions").append(link);
                    });
                </script>
            </main>`,
        );

        const productPage = new ProductDescriptionPageSteps(page);
        await productPage.addToCartAndOpenCart(
            "Go to cart",
            cartFlowData.productName,
        );
        await new ViewCartPageSteps(page).verifyItemAndTotalAmountInCart(
            cartFlowData.productName,
            cartFlowData.productPrice,
        );
        expect(
            await page.evaluate(() => sessionStorage.getItem("add-attempts")),
        ).toBe("2");
    });
});
