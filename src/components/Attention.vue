<script>
    export default{
        name:"Attention",
        data(){
            return{
                methods:{
                    beforeLeavingSite(event){
                        event.preventDefault()
                        event.return("You are about to leave the study website")
                    }
                },
                mounted(){
                    window.addEventListener("beforeleaving",this.beforeLeavingSite)
                },
                beforeUnmount(){
                    window.removeEventListener("beforeleaving",this.beforeLeavingSite)
                }
            }
        }
    }
</script>

<template>
</template>

<style scoped>
</style>